var cs=Object.defineProperty;var ds=(i,e,t)=>e in i?cs(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var U=(i,e,t)=>ds(i,typeof e!="symbol"?e+"":e,t);import{c as fs,S as si,N as Ht,C as Ne,F as Oa,M as rn,V as xe,R as us,a as xt,W as ln,b as ct,L as hn,H as Nn,U as jt,D as dt,B as Rt,d as Sn,t as hs,e as ps,f as On,p as ms,w as nn,g as gs,E as vs,h as Tt,P as mn,A as _s,i as Nt,j as Ln,k as gi,l as Tn,m as Mn,n as Ba,o as Ss,q as an,r as Un,s as Ts,u as Ms,v as un,O as Es,x as xs,y as bs,z as As,G as ys,I as Cs,J as Rs,K as ws,Q as Ps,T as Ds,X as Ls,Y as Us,Z as Is,_ as Fs,$ as Ns,a0 as Os,a1 as Bs,a2 as Hs,a3 as zn,a4 as sn,a5 as An,a6 as Gs,a7 as gn,a8 as ks,a9 as zs,aa as Vs,ab as Ws,ac as Ha,ad as $s,ae as Xs,af as Ys,ag as qs,ah as Ye,ai as Ks,aj as js,ak as Zs,al as Zt,am as vi,an as vn,ao as Ae,ap as Ga,aq as Kt,ar as Ft,as as In,at as ka,au as za,av as St,aw as Va,ax as Bt,ay as Qs,az as Js,aA as eo,aB as Wa,aC as qt,aD as to,aE as no,aF as io,aG as ao,aH as so,aI as $a,aJ as oo,aK as Xa,aL as Ya,aM as Vn,aN as Wn,aO as $n,aP as Xn,aQ as et,aR as Ci,aS as Ri,aT as wi,aU as Pi,aV as Di,aW as Li,aX as Ui,aY as Ii,aZ as Fi,a_ as Ni,a$ as Oi,b0 as Bi,b1 as Hi,b2 as Gi,b3 as ki,b4 as zi,b5 as Vi,b6 as Wi,b7 as $i,b8 as Xi,b9 as Yi,ba as Yn,bb as qi,bc as Ki,bd as ro,be as ji,bf as Zi,bg as Qi,bh as oi,bi as ri,bj as li,bk as ci,bl as di,bm as fi,bn as ui,bo as lo,bp as Ji,bq as co,br as Pn,bs as fo,bt as ea,bu as ta,bv as na,bw as hi,bx as pi,by as uo,bz as qa,bA as ho,bB as Bn,bC as po,bD as mo,bE as Ka,bF as ht,bG as ia,bH as ja,bI as aa,bJ as Za,bK as En,bL as cn,bM as go,bN as lt,bO as vo,bP as _o,bQ as So,bR as sa,bS as Et,bT as To,bU as Mo,bV as Eo,bW as xo,bX as bo,bY as Ao,bZ as yo,b_ as Co,b$ as Ro,c0 as wo,c1 as Po,c2 as Do,c3 as Lo,c4 as Uo,c5 as Io,c6 as Fo,c7 as No,c8 as Oo,c9 as Bo,ca as Ho,cb as Go,cc as ko,cd as gt,ce as oa,cf as Fn,cg as zo,ch as Vo,ci as zt,cj as ra,ck as Wo,cl as _i,cm as $o,cn as Xo,co as Yo,cp as qo,cq as Ot,cr as la,cs as qn,ct as yn,cu as ca,cv as Ko,cw as Jt,cx as en,cy as Kn,cz as jo,cA as It,cB as Zo}from"./players-BFf6UbN4.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qa(){let i=null,e=!1,t=null,n=null;function a(s,o){t(s,o),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Qo(i){const e=new WeakMap;function t(r,l){const c=r.array,d=r.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,d),r.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,r),u.length===0)i.bufferSubData(c,0,d);else{u.sort((_,b)=>_.start-b.start);let p=0;for(let _=1;_<u.length;_++){const b=u[p],x=u[_];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++p,u[p]=x)}u.length=p+1;for(let _=0,b=u.length;_<b;_++){const x=u[_];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=e.get(r);l&&(i.deleteBuffer(l.buffer),e.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const d=e.get(r);(!d||d.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=e.get(r);if(c===void 0)e.set(r,t(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:a,remove:s,update:o}}var Jo=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,er=`#ifdef USE_ALPHAHASH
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
#endif`,tr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ir=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ar=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sr=`#ifdef USE_AOMAP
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
#endif`,or=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rr=`#ifdef USE_BATCHING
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
#endif`,lr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ur=`#ifdef USE_IRIDESCENCE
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
#endif`,hr=`#ifdef USE_BUMPMAP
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
#endif`,pr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_r=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mr=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Er=`#define PI 3.141592653589793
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
} // validated`,xr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,br=`vec3 transformedNormal = objectNormal;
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
#endif`,Ar=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wr="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pr=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dr=`#ifdef USE_ENVMAP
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
#endif`,Lr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ur=`#ifdef USE_ENVMAP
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
#endif`,Ir=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fr=`#ifdef USE_ENVMAP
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
#endif`,Nr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Or=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Br=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gr=`#ifdef USE_GRADIENTMAP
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
}`,kr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wr=`uniform bool receiveShadow;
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
#endif`,$r=`#ifdef USE_ENVMAP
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
#endif`,Xr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jr=`PhysicalMaterial material;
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
#endif`,Zr=`struct PhysicalMaterial {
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
}`,Qr=`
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
#endif`,Jr=`#if defined( RE_IndirectDiffuse )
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
#endif`,el=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tl=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nl=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,il=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,al=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ol=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rl=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ll=`#if defined( USE_POINTS_UV )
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
#endif`,cl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dl=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ul=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pl=`#ifdef USE_MORPHTARGETS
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
#endif`,ml=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_l=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ml=`#ifdef USE_NORMALMAP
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
#endif`,El=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Al=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dl=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ll=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ul=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Il=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fl=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nl=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ol=`float getShadowMask() {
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
}`,Bl=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hl=`#ifdef USE_SKINNING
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
#endif`,Gl=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kl=`#ifdef USE_SKINNING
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
#endif`,zl=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vl=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wl=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$l=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xl=`#ifdef USE_TRANSMISSION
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
#endif`,Yl=`#ifdef USE_TRANSMISSION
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
#endif`,ql=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jl=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zl=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ql=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jl=`uniform sampler2D t2D;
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
}`,ec=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tc=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ic=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ac=`#include <common>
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
}`,sc=`#if DEPTH_PACKING == 3200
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
}`,oc=`#define DISTANCE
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
}`,rc=`#define DISTANCE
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
}`,lc=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cc=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dc=`uniform float scale;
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
}`,fc=`uniform vec3 diffuse;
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
}`,uc=`#include <common>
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
}`,hc=`uniform vec3 diffuse;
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
}`,pc=`#define LAMBERT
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
}`,mc=`#define LAMBERT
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
}`,gc=`#define MATCAP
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
}`,vc=`#define MATCAP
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
}`,_c=`#define NORMAL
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
}`,Sc=`#define NORMAL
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
}`,Tc=`#define PHONG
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
}`,Mc=`#define PHONG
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
}`,Ec=`#define STANDARD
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
}`,xc=`#define STANDARD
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
}`,bc=`#define TOON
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
}`,Ac=`#define TOON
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
}`,yc=`uniform float size;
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
}`,Cc=`uniform vec3 diffuse;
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
}`,Rc=`#include <common>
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
}`,wc=`uniform vec3 color;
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
}`,Pc=`uniform float rotation;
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
}`,Dc=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:Jo,alphahash_pars_fragment:er,alphamap_fragment:tr,alphamap_pars_fragment:nr,alphatest_fragment:ir,alphatest_pars_fragment:ar,aomap_fragment:sr,aomap_pars_fragment:or,batching_pars_vertex:rr,batching_vertex:lr,begin_vertex:cr,beginnormal_vertex:dr,bsdfs:fr,iridescence_fragment:ur,bumpmap_pars_fragment:hr,clipping_planes_fragment:pr,clipping_planes_pars_fragment:mr,clipping_planes_pars_vertex:gr,clipping_planes_vertex:vr,color_fragment:_r,color_pars_fragment:Sr,color_pars_vertex:Tr,color_vertex:Mr,common:Er,cube_uv_reflection_fragment:xr,defaultnormal_vertex:br,displacementmap_pars_vertex:Ar,displacementmap_vertex:yr,emissivemap_fragment:Cr,emissivemap_pars_fragment:Rr,colorspace_fragment:wr,colorspace_pars_fragment:Pr,envmap_fragment:Dr,envmap_common_pars_fragment:Lr,envmap_pars_fragment:Ur,envmap_pars_vertex:Ir,envmap_physical_pars_fragment:$r,envmap_vertex:Fr,fog_vertex:Nr,fog_pars_vertex:Or,fog_fragment:Br,fog_pars_fragment:Hr,gradientmap_pars_fragment:Gr,lightmap_pars_fragment:kr,lights_lambert_fragment:zr,lights_lambert_pars_fragment:Vr,lights_pars_begin:Wr,lights_toon_fragment:Xr,lights_toon_pars_fragment:Yr,lights_phong_fragment:qr,lights_phong_pars_fragment:Kr,lights_physical_fragment:jr,lights_physical_pars_fragment:Zr,lights_fragment_begin:Qr,lights_fragment_maps:Jr,lights_fragment_end:el,logdepthbuf_fragment:tl,logdepthbuf_pars_fragment:nl,logdepthbuf_pars_vertex:il,logdepthbuf_vertex:al,map_fragment:sl,map_pars_fragment:ol,map_particle_fragment:rl,map_particle_pars_fragment:ll,metalnessmap_fragment:cl,metalnessmap_pars_fragment:dl,morphinstance_vertex:fl,morphcolor_vertex:ul,morphnormal_vertex:hl,morphtarget_pars_vertex:pl,morphtarget_vertex:ml,normal_fragment_begin:gl,normal_fragment_maps:vl,normal_pars_fragment:_l,normal_pars_vertex:Sl,normal_vertex:Tl,normalmap_pars_fragment:Ml,clearcoat_normal_fragment_begin:El,clearcoat_normal_fragment_maps:xl,clearcoat_pars_fragment:bl,iridescence_pars_fragment:Al,opaque_fragment:yl,packing:Cl,premultiplied_alpha_fragment:Rl,project_vertex:wl,dithering_fragment:Pl,dithering_pars_fragment:Dl,roughnessmap_fragment:Ll,roughnessmap_pars_fragment:Ul,shadowmap_pars_fragment:Il,shadowmap_pars_vertex:Fl,shadowmap_vertex:Nl,shadowmask_pars_fragment:Ol,skinbase_vertex:Bl,skinning_pars_vertex:Hl,skinning_vertex:Gl,skinnormal_vertex:kl,specularmap_fragment:zl,specularmap_pars_fragment:Vl,tonemapping_fragment:Wl,tonemapping_pars_fragment:$l,transmission_fragment:Xl,transmission_pars_fragment:Yl,uv_pars_fragment:ql,uv_pars_vertex:Kl,uv_vertex:jl,worldpos_vertex:Zl,background_vert:Ql,background_frag:Jl,backgroundCube_vert:ec,backgroundCube_frag:tc,cube_vert:nc,cube_frag:ic,depth_vert:ac,depth_frag:sc,distanceRGBA_vert:oc,distanceRGBA_frag:rc,equirect_vert:lc,equirect_frag:cc,linedashed_vert:dc,linedashed_frag:fc,meshbasic_vert:uc,meshbasic_frag:hc,meshlambert_vert:pc,meshlambert_frag:mc,meshmatcap_vert:gc,meshmatcap_frag:vc,meshnormal_vert:_c,meshnormal_frag:Sc,meshphong_vert:Tc,meshphong_frag:Mc,meshphysical_vert:Ec,meshphysical_frag:xc,meshtoon_vert:bc,meshtoon_frag:Ac,points_vert:yc,points_frag:Cc,shadow_vert:Rc,shadow_frag:wc,sprite_vert:Pc,sprite_frag:Dc},ie={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Lt={basic:{uniforms:Et([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:Et([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:Et([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:Et([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:Et([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:Et([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:Et([ie.points,ie.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:Et([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:Et([ie.common,ie.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:Et([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:Et([ie.sprite,ie.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:Et([ie.common,ie.displacementmap,{referencePosition:{value:new xe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:Et([ie.lights,ie.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Lt.physical={uniforms:Et([Lt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};const Cn={r:0,b:0,g:0},Vt=new ja,Lc=new rn;function Uc(i,e,t,n,a,s,o){const r=new Ne(0);let l=s===!0?0:1,c,d,u=null,p=0,_=null;function b(M){let E=M.isScene===!0?M.background:null;return E&&E.isTexture&&(E=(M.backgroundBlurriness>0?t:e).get(E)),E}function x(M){let E=!1;const B=b(M);B===null?f(r,l):B&&B.isColor&&(f(B,1),E=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function h(M,E){const B=b(E);B&&(B.isCubeTexture||B.mapping===Bn)?(d===void 0&&(d=new Ae(new ht(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:ia(Lt.backgroundCube.uniforms),vertexShader:Lt.backgroundCube.vertexShader,fragmentShader:Lt.backgroundCube.fragmentShader,side:Rt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,A,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(d)),Vt.copy(E.backgroundRotation),Vt.x*=-1,Vt.y*=-1,Vt.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Vt.y*=-1,Vt.z*=-1),d.material.uniforms.envMap.value=B,d.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Lc.makeRotationFromEuler(Vt)),d.material.toneMapped=ct.getTransfer(B.colorSpace)!==et,(u!==B||p!==B.version||_!==i.toneMapping)&&(d.material.needsUpdate=!0,u=B,p=B.version,_=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):B&&B.isTexture&&(c===void 0&&(c=new Ae(new Bt(2,2),new Zt({name:"BackgroundMaterial",uniforms:ia(Lt.background.uniforms),vertexShader:Lt.background.vertexShader,fragmentShader:Lt.background.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=B,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=ct.getTransfer(B.colorSpace)!==et,B.matrixAutoUpdate===!0&&B.updateMatrix(),c.material.uniforms.uvTransform.value.copy(B.matrix),(u!==B||p!==B.version||_!==i.toneMapping)&&(c.material.needsUpdate=!0,u=B,p=B.version,_=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,E){M.getRGB(Cn,Ka(i)),n.buffers.color.setClear(Cn.r,Cn.g,Cn.b,E,o)}function C(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(M,E=1){r.set(M),l=E,f(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(r,l)},render:x,addToRenderList:h,dispose:C}}function Ic(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=p(null);let s=a,o=!1;function r(v,P,X,z,Y){let Z=!1;const O=u(z,X,P);s!==O&&(s=O,c(s.object)),Z=_(v,z,X,Y),Z&&b(v,z,X,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,E(v,P,X,z),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function d(v){return i.deleteVertexArray(v)}function u(v,P,X){const z=X.wireframe===!0;let Y=n[v.id];Y===void 0&&(Y={},n[v.id]=Y);let Z=Y[P.id];Z===void 0&&(Z={},Y[P.id]=Z);let O=Z[z];return O===void 0&&(O=p(l()),Z[z]=O),O}function p(v){const P=[],X=[],z=[];for(let Y=0;Y<t;Y++)P[Y]=0,X[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:X,attributeDivisors:z,object:v,attributes:{},index:null}}function _(v,P,X,z){const Y=s.attributes,Z=P.attributes;let O=0;const te=X.getAttributes();for(const V in te)if(te[V].location>=0){const Ee=Y[V];let De=Z[V];if(De===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(De=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(De=v.instanceColor)),Ee===void 0||Ee.attribute!==De||De&&Ee.data!==De.data)return!0;O++}return s.attributesNum!==O||s.index!==z}function b(v,P,X,z){const Y={},Z=P.attributes;let O=0;const te=X.getAttributes();for(const V in te)if(te[V].location>=0){let Ee=Z[V];Ee===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(Ee=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(Ee=v.instanceColor));const De={};De.attribute=Ee,Ee&&Ee.data&&(De.data=Ee.data),Y[V]=De,O++}s.attributes=Y,s.attributesNum=O,s.index=z}function x(){const v=s.newAttributes;for(let P=0,X=v.length;P<X;P++)v[P]=0}function h(v){f(v,0)}function f(v,P){const X=s.newAttributes,z=s.enabledAttributes,Y=s.attributeDivisors;X[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),Y[v]!==P&&(i.vertexAttribDivisor(v,P),Y[v]=P)}function C(){const v=s.newAttributes,P=s.enabledAttributes;for(let X=0,z=P.length;X<z;X++)P[X]!==v[X]&&(i.disableVertexAttribArray(X),P[X]=0)}function M(v,P,X,z,Y,Z,O){O===!0?i.vertexAttribIPointer(v,P,X,Y,Z):i.vertexAttribPointer(v,P,X,z,Y,Z)}function E(v,P,X,z){x();const Y=z.attributes,Z=X.getAttributes(),O=P.defaultAttributeValues;for(const te in Z){const V=Z[te];if(V.location>=0){let ge=Y[te];if(ge===void 0&&(te==="instanceMatrix"&&v.instanceMatrix&&(ge=v.instanceMatrix),te==="instanceColor"&&v.instanceColor&&(ge=v.instanceColor)),ge!==void 0){const Ee=ge.normalized,De=ge.itemSize,ze=e.get(ge);if(ze===void 0)continue;const ne=ze.buffer,G=ze.type,ee=ze.bytesPerElement,de=G===i.INT||G===i.UNSIGNED_INT||ge.gpuType===Wa;if(ge.isInterleavedBufferAttribute){const ae=ge.data,ye=ae.stride,we=ge.offset;if(ae.isInstancedInterleavedBuffer){for(let Oe=0;Oe<V.locationSize;Oe++)f(V.location+Oe,ae.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Oe=0;Oe<V.locationSize;Oe++)h(V.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Oe=0;Oe<V.locationSize;Oe++)M(V.location+Oe,De/V.locationSize,G,Ee,ye*ee,(we+De/V.locationSize*Oe)*ee,de)}else{if(ge.isInstancedBufferAttribute){for(let ae=0;ae<V.locationSize;ae++)f(V.location+ae,ge.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ae=0;ae<V.locationSize;ae++)h(V.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let ae=0;ae<V.locationSize;ae++)M(V.location+ae,De/V.locationSize,G,Ee,De*ee,De/V.locationSize*ae*ee,de)}}else if(O!==void 0){const Ee=O[te];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(V.location,Ee);break;case 3:i.vertexAttrib3fv(V.location,Ee);break;case 4:i.vertexAttrib4fv(V.location,Ee);break;default:i.vertexAttrib1fv(V.location,Ee)}}}}C()}function B(){H();for(const v in n){const P=n[v];for(const X in P){const z=P[X];for(const Y in z)d(z[Y].object),delete z[Y];delete P[X]}delete n[v]}}function L(v){if(n[v.id]===void 0)return;const P=n[v.id];for(const X in P){const z=P[X];for(const Y in z)d(z[Y].object),delete z[Y];delete P[X]}delete n[v.id]}function A(v){for(const P in n){const X=n[P];if(X[v.id]===void 0)continue;const z=X[v.id];for(const Y in z)d(z[Y].object),delete z[Y];delete X[v.id]}}function H(){S(),o=!0,s!==a&&(s=a,c(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:r,reset:H,resetDefaultState:S,dispose:B,releaseStatesOfGeometry:L,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:h,disableUnusedAttributes:C}}function Fc(i,e,t){let n;function a(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function r(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let _=0;for(let b=0;b<u;b++)_+=d[b];t.update(_,n,1)}function l(c,d,u,p){if(u===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let b=0;b<c.length;b++)o(c[b],d[b],p[b]);else{_.multiDrawArraysInstancedWEBGL(n,c,0,d,0,p,0,u);let b=0;for(let x=0;x<u;x++)b+=d[x]*p[x];t.update(b,n,1)}}this.setMode=a,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function Nc(i,e,t,n){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(A){return!(A!==Nt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(A){const H=A===Nn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==jt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==qt&&!H)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),_=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),h=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=b>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:_,maxVertexTextures:b,maxTextureSize:x,maxCubemapSize:h,maxAttributes:f,maxVertexUniforms:C,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:B,maxSamples:L}}function Oc(i){const e=this;let t=null,n=0,a=!1,s=!1;const o=new qs,r=new Ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const _=u.length!==0||p||n!==0||a;return a=p,n=u.length,_},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=d(u,p,0)},this.setState=function(u,p,_){const b=u.clippingPlanes,x=u.clipIntersection,h=u.clipShadows,f=i.get(u);if(!a||b===null||b.length===0||s&&!h)s?d(null):c();else{const C=s?0:n,M=C*4;let E=f.clippingState||null;l.value=E,E=d(b,p,M,_);for(let B=0;B!==M;++B)E[B]=t[B];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,p,_,b){const x=u!==null?u.length:0;let h=null;if(x!==0){if(h=l.value,b!==!0||h===null){const f=_+x*4,C=p.matrixWorldInverse;r.getNormalMatrix(C),(h===null||h.length<f)&&(h=new Float32Array(f));for(let M=0,E=_;M!==x;++M,E+=4)o.copy(u[M]).applyMatrix4(C,r),o.normal.toArray(h,E),h[E+3]=o.constant}l.value=h,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,h}}function Bc(i){let e=new WeakMap;function t(o,r){return r===hi?o.mapping=En:r===pi&&(o.mapping=cn),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===hi||r===pi)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new uo(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",a),t(c.texture,o.mapping)}else return null}}return o}function a(o){const r=o.target;r.removeEventListener("dispose",a);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const on=4,da=[.125,.215,.35,.446,.526,.582],Yt=20,jn=new go,fa=new Ne;let Zn=null,Qn=0,Jn=0,ei=!1;const Xt=(1+Math.sqrt(5))/2,tn=1/Xt,ua=[new xe(-Xt,tn,0),new xe(Xt,tn,0),new xe(-tn,0,Xt),new xe(tn,0,Xt),new xe(0,Xt,-tn),new xe(0,Xt,tn),new xe(-1,1,-1),new xe(1,1,-1),new xe(-1,1,1),new xe(1,1,1)];class ha{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100){Zn=this._renderer.getRenderTarget(),Qn=this._renderer.getActiveCubeFace(),Jn=this._renderer.getActiveMipmapLevel(),ei=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,a,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ga(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ma(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zn,Qn,Jn),this._renderer.xr.enabled=ei,e.scissorTest=!1,Rn(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===En||e.mapping===cn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zn=this._renderer.getRenderTarget(),Qn=this._renderer.getActiveCubeFace(),Jn=this._renderer.getActiveMipmapLevel(),ei=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Nn,format:Nt,colorSpace:On,depthBuffer:!1},a=pa(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pa(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hc(s)),this._blurMaterial=Gc(s,e,t)}return a}_compileMaterial(e){const t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,jn)}_sceneToCubeUV(e,t,n,a){const r=new mn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(fa),d.toneMapping=Ht,d.autoClear=!1;const _=new lt({name:"PMREM.Background",side:Rt,depthWrite:!1,depthTest:!1}),b=new Ae(new ht,_);let x=!1;const h=e.background;h?h.isColor&&(_.color.copy(h),e.background=null,x=!0):(_.color.copy(fa),x=!0);for(let f=0;f<6;f++){const C=f%3;C===0?(r.up.set(0,l[f],0),r.lookAt(c[f],0,0)):C===1?(r.up.set(0,0,l[f]),r.lookAt(0,c[f],0)):(r.up.set(0,l[f],0),r.lookAt(0,0,c[f]));const M=this._cubeSize;Rn(a,C*M,f>2?M:0,M,M),d.setRenderTarget(a),x&&d.render(b,r),d.render(e,r)}b.geometry.dispose(),b.material.dispose(),d.toneMapping=p,d.autoClear=u,e.background=h}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===En||e.mapping===cn;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=ga()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ma());const s=a?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;const l=this._cubeSize;Rn(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,jn)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=ua[(a-s-1)%ua.length];this._blur(e,s-1,s,o,r)}t.autoClear=n}_blur(e,t,n,a,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,a,"latitudinal",s),this._halfBlur(o,e,n,n,a,"longitudinal",s)}_halfBlur(e,t,n,a,s,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new Ae(this._lodPlanes[a],c),p=c.uniforms,_=this._sizeLods[n]-1,b=isFinite(s)?Math.PI/(2*_):2*Math.PI/(2*Yt-1),x=s/b,h=isFinite(s)?1+Math.floor(d*x):Yt;h>Yt&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${h} samples when the maximum is set to ${Yt}`);const f=[];let C=0;for(let A=0;A<Yt;++A){const H=A/x,S=Math.exp(-H*H/2);f.push(S),A===0?C+=S:A<h&&(C+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/C;p.envMap.value=e.texture,p.samples.value=h,p.weights.value=f,p.latitudinal.value=o==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:M}=this;p.dTheta.value=b,p.mipInt.value=M-n;const E=this._sizeLods[a],B=3*E*(a>M-on?a-M+on:0),L=4*(this._cubeSize-E);Rn(t,B,L,3*E,2*E),l.setRenderTarget(t),l.render(u,jn)}}function Hc(i){const e=[],t=[],n=[];let a=i;const s=i-on+1+da.length;for(let o=0;o<s;o++){const r=Math.pow(2,a);t.push(r);let l=1/r;o>i-on?l=da[o-i+on-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),d=-c,u=1+c,p=[d,d,u,d,u,u,d,d,u,u,d,u],_=6,b=6,x=3,h=2,f=1,C=new Float32Array(x*b*_),M=new Float32Array(h*b*_),E=new Float32Array(f*b*_);for(let L=0;L<_;L++){const A=L%3*2/3-1,H=L>2?0:-1,S=[A,H,0,A+2/3,H,0,A+2/3,H+1,0,A,H,0,A+2/3,H+1,0,A,H+1,0];C.set(S,x*b*L),M.set(p,h*b*L);const v=[L,L,L,L,L,L];E.set(v,f*b*L)}const B=new vi;B.setAttribute("position",new vn(C,x)),B.setAttribute("uv",new vn(M,h)),B.setAttribute("faceIndex",new vn(E,f)),e.push(B),a>on&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function pa(i,e,t){const n=new ln(i,e,t);return n.texture.mapping=Bn,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rn(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function Gc(i,e,t){const n=new Float32Array(Yt),a=new xe(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:Yt,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Si(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function ma(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Si(),fragmentShader:`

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
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function ga(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Si(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kt,depthTest:!1,depthWrite:!1})}function Si(){return`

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
	`}function kc(i){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===hi||l===pi,d=l===En||l===cn;if(c||d){let u=e.get(r);const p=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return t===null&&(t=new ha(i)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),u.texture;if(u!==void 0)return u.texture;{const _=r.image;return c&&_&&_.height>0||d&&_&&a(_)?(t===null&&(t=new ha(i)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,e.set(r,u),r.addEventListener("dispose",s),u.texture):null}}}return r}function a(r){let l=0;const c=6;for(let d=0;d<c;d++)r[d]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function zc(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&nn("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function Vc(i,e,t,n){const a={},s=new WeakMap;function o(u){const p=u.target;p.index!==null&&e.remove(p.index);for(const b in p.attributes)e.remove(p.attributes[b]);p.removeEventListener("dispose",o),delete a[p.id];const _=s.get(p);_&&(e.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function r(u,p){return a[p.id]===!0||(p.addEventListener("dispose",o),a[p.id]=!0,t.memory.geometries++),p}function l(u){const p=u.attributes;for(const _ in p)e.update(p[_],i.ARRAY_BUFFER)}function c(u){const p=[],_=u.index,b=u.attributes.position;let x=0;if(_!==null){const C=_.array;x=_.version;for(let M=0,E=C.length;M<E;M+=3){const B=C[M+0],L=C[M+1],A=C[M+2];p.push(B,L,L,A,A,B)}}else if(b!==void 0){const C=b.array;x=b.version;for(let M=0,E=C.length/3-1;M<E;M+=3){const B=M+0,L=M+1,A=M+2;p.push(B,L,L,A,A,B)}}else return;const h=new(So(p)?vo:_o)(p,1);h.version=x;const f=s.get(u);f&&e.remove(f),s.set(u,h)}function d(u){const p=s.get(u);if(p){const _=u.index;_!==null&&p.version<_.version&&c(u)}else c(u);return s.get(u)}return{get:r,update:l,getWireframeAttribute:d}}function Wc(i,e,t){let n;function a(p){n=p}let s,o;function r(p){s=p.type,o=p.bytesPerElement}function l(p,_){i.drawElements(n,_,s,p*o),t.update(_,n,1)}function c(p,_,b){b!==0&&(i.drawElementsInstanced(n,_,s,p*o,b),t.update(_,n,b))}function d(p,_,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,_,0,s,p,0,b);let h=0;for(let f=0;f<b;f++)h+=_[f];t.update(h,n,1)}function u(p,_,b,x){if(b===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let f=0;f<p.length;f++)c(p[f]/o,_[f],x[f]);else{h.multiDrawElementsInstancedWEBGL(n,_,0,s,p,0,x,0,b);let f=0;for(let C=0;C<b;C++)f+=_[C]*x[C];t.update(f,n,1)}}this.setMode=a,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function $c(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,r){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=r*(s/3);break;case i.LINES:t.lines+=r*(s/2);break;case i.LINE_STRIP:t.lines+=r*(s-1);break;case i.LINE_LOOP:t.lines+=r*s;break;case i.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function Xc(i,e,t){const n=new WeakMap,a=new xt;function s(o,r,l){const c=o.morphTargetInfluences,d=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=d!==void 0?d.length:0;let p=n.get(r);if(p===void 0||p.count!==u){let S=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const _=r.morphAttributes.position!==void 0,b=r.morphAttributes.normal!==void 0,x=r.morphAttributes.color!==void 0,h=r.morphAttributes.position||[],f=r.morphAttributes.normal||[],C=r.morphAttributes.color||[];let M=0;_===!0&&(M=1),b===!0&&(M=2),x===!0&&(M=3);let E=r.attributes.position.count*M,B=1;E>e.maxTextureSize&&(B=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const L=new Float32Array(E*B*4*u),A=new qa(L,E,B,u);A.type=qt,A.needsUpdate=!0;const H=M*4;for(let v=0;v<u;v++){const P=h[v],X=f[v],z=C[v],Y=E*B*4*v;for(let Z=0;Z<P.count;Z++){const O=Z*H;_===!0&&(a.fromBufferAttribute(P,Z),L[Y+O+0]=a.x,L[Y+O+1]=a.y,L[Y+O+2]=a.z,L[Y+O+3]=0),b===!0&&(a.fromBufferAttribute(X,Z),L[Y+O+4]=a.x,L[Y+O+5]=a.y,L[Y+O+6]=a.z,L[Y+O+7]=0),x===!0&&(a.fromBufferAttribute(z,Z),L[Y+O+8]=a.x,L[Y+O+9]=a.y,L[Y+O+10]=a.z,L[Y+O+11]=z.itemSize===4?a.w:1)}}p={count:u,texture:A,size:new Tt(E,B)},n.set(r,p),r.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];const b=r.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",b),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Yc(i,e,t,n){let a=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,u=e.get(l,d);if(a.get(u)!==c&&(e.update(u),a.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),a.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==c&&(p.update(),a.set(p,c))}return u}function o(){a=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Ja=new Va,va=new Ba(1,1),es=new qa,ts=new Po,ns=new wo,_a=[],Sa=[],Ta=new Float32Array(16),Ma=new Float32Array(9),Ea=new Float32Array(4);function dn(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let s=_a[a];if(s===void 0&&(s=new Float32Array(a),_a[a]=s),e!==0){n.toArray(s,0);for(let o=1,r=0;o!==e;++o)r+=t,i[o].toArray(s,r)}return s}function ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hn(i,e){let t=Sa[e];t===void 0&&(t=new Int32Array(e),Sa[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function qc(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Kc(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2fv(this.addr,e),ut(t,e)}}function jc(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ft(t,e))return;i.uniform3fv(this.addr,e),ut(t,e)}}function Zc(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4fv(this.addr,e),ut(t,e)}}function Qc(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ut(t,e)}else{if(ft(t,n))return;Ea.set(n),i.uniformMatrix2fv(this.addr,!1,Ea),ut(t,n)}}function Jc(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ut(t,e)}else{if(ft(t,n))return;Ma.set(n),i.uniformMatrix3fv(this.addr,!1,Ma),ut(t,n)}}function ed(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ut(t,e)}else{if(ft(t,n))return;Ta.set(n),i.uniformMatrix4fv(this.addr,!1,Ta),ut(t,n)}}function td(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2iv(this.addr,e),ut(t,e)}}function id(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3iv(this.addr,e),ut(t,e)}}function ad(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4iv(this.addr,e),ut(t,e)}}function sd(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function od(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ft(t,e))return;i.uniform2uiv(this.addr,e),ut(t,e)}}function rd(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ft(t,e))return;i.uniform3uiv(this.addr,e),ut(t,e)}}function ld(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ft(t,e))return;i.uniform4uiv(this.addr,e),ut(t,e)}}function cd(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(va.compareFunction=Ha,s=va):s=Ja,t.setTexture2D(e||s,a)}function dd(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||ts,a)}function fd(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||ns,a)}function ud(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||es,a)}function hd(i){switch(i){case 5126:return qc;case 35664:return Kc;case 35665:return jc;case 35666:return Zc;case 35674:return Qc;case 35675:return Jc;case 35676:return ed;case 5124:case 35670:return td;case 35667:case 35671:return nd;case 35668:case 35672:return id;case 35669:case 35673:return ad;case 5125:return sd;case 36294:return od;case 36295:return rd;case 36296:return ld;case 35678:case 36198:case 36298:case 36306:case 35682:return cd;case 35679:case 36299:case 36307:return dd;case 35680:case 36300:case 36308:case 36293:return fd;case 36289:case 36303:case 36311:case 36292:return ud}}function pd(i,e){i.uniform1fv(this.addr,e)}function md(i,e){const t=dn(e,this.size,2);i.uniform2fv(this.addr,t)}function gd(i,e){const t=dn(e,this.size,3);i.uniform3fv(this.addr,t)}function vd(i,e){const t=dn(e,this.size,4);i.uniform4fv(this.addr,t)}function _d(i,e){const t=dn(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Sd(i,e){const t=dn(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Td(i,e){const t=dn(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Md(i,e){i.uniform1iv(this.addr,e)}function Ed(i,e){i.uniform2iv(this.addr,e)}function xd(i,e){i.uniform3iv(this.addr,e)}function bd(i,e){i.uniform4iv(this.addr,e)}function Ad(i,e){i.uniform1uiv(this.addr,e)}function yd(i,e){i.uniform2uiv(this.addr,e)}function Cd(i,e){i.uniform3uiv(this.addr,e)}function Rd(i,e){i.uniform4uiv(this.addr,e)}function wd(i,e,t){const n=this.cache,a=e.length,s=Hn(t,a);ft(n,s)||(i.uniform1iv(this.addr,s),ut(n,s));for(let o=0;o!==a;++o)t.setTexture2D(e[o]||Ja,s[o])}function Pd(i,e,t){const n=this.cache,a=e.length,s=Hn(t,a);ft(n,s)||(i.uniform1iv(this.addr,s),ut(n,s));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||ts,s[o])}function Dd(i,e,t){const n=this.cache,a=e.length,s=Hn(t,a);ft(n,s)||(i.uniform1iv(this.addr,s),ut(n,s));for(let o=0;o!==a;++o)t.setTextureCube(e[o]||ns,s[o])}function Ld(i,e,t){const n=this.cache,a=e.length,s=Hn(t,a);ft(n,s)||(i.uniform1iv(this.addr,s),ut(n,s));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||es,s[o])}function Ud(i){switch(i){case 5126:return pd;case 35664:return md;case 35665:return gd;case 35666:return vd;case 35674:return _d;case 35675:return Sd;case 35676:return Td;case 5124:case 35670:return Md;case 35667:case 35671:return Ed;case 35668:case 35672:return xd;case 35669:case 35673:return bd;case 5125:return Ad;case 36294:return yd;case 36295:return Cd;case 36296:return Rd;case 35678:case 36198:case 36298:case 36306:case 35682:return wd;case 35679:case 36299:case 36307:return Pd;case 35680:case 36300:case 36308:case 36293:return Dd;case 36289:case 36303:case 36311:case 36292:return Ld}}class Id{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hd(t.type)}}class Fd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ud(t.type)}}class Nd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let s=0,o=a.length;s!==o;++s){const r=a[s];r.setValue(e,t[r.id],n)}}}const ti=/(\w+)(\])?(\[|\.)?/g;function xa(i,e){i.seq.push(e),i.map[e.id]=e}function Od(i,e,t){const n=i.name,a=n.length;for(ti.lastIndex=0;;){const s=ti.exec(n),o=ti.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===a){xa(t,c===void 0?new Id(r,i,e):new Fd(r,i,e));break}else{let u=t.map[r];u===void 0&&(u=new Nd(r),xa(t,u)),t=u}}}class Dn{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const s=e.getActiveUniform(t,a),o=e.getUniformLocation(t,s.name);Od(s,o,this)}}setValue(e,t,n,a){const s=this.map[t];s!==void 0&&s.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let s=0,o=t.length;s!==o;++s){const r=t[s],l=n[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,s=e.length;a!==s;++a){const o=e[a];o.id in t&&n.push(o)}return n}}function ba(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Bd=37297;let Hd=0;function Gd(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=a;o<s;o++){const r=o+1;n.push(`${r===e?">":" "} ${r}: ${t[o]}`)}return n.join(`
`)}const Aa=new Ye;function kd(i){ct._getMatrix(Aa,ct.workingColorSpace,i);const e=`mat3( ${Aa.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Za:return[e,"LinearTransferOETF"];case et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ya(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=i.getShaderInfoLog(e).trim();if(n&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+Gd(i.getShaderSource(e),o)}else return a}function zd(i,e){const t=kd(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vd(i,e){let t;switch(e){case Ro:t="Linear";break;case Co:t="Reinhard";break;case yo:t="Cineon";break;case Ao:t="ACESFilmic";break;case bo:t="AgX";break;case xo:t="Neutral";break;case Eo:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const wn=new xe;function Wd(){ct.getLuminanceCoefficients(wn);const i=wn.x.toFixed(4),e=wn.y.toFixed(4),t=wn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $d(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pn).join(`
`)}function Xd(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Yd(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(e,a),o=s.name;let r=1;s.type===i.FLOAT_MAT2&&(r=2),s.type===i.FLOAT_MAT3&&(r=3),s.type===i.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:r}}return t}function pn(i){return i!==""}function Ca(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ra(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qd=/^[ \t]*#include +<([\w\d./]+)>/gm;function mi(i){return i.replace(qd,jd)}const Kd=new Map;function jd(i,e){let t=Fe[e];if(t===void 0){const n=Kd.get(e);if(n!==void 0)t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mi(t)}const Zd=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wa(i){return i.replace(Zd,Qd)}function Qd(i,e,t,n){let a="";for(let s=parseInt(e);s<parseInt(t);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Pa(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Jd(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ga?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mo?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ft&&(e="SHADOWMAP_TYPE_VSM"),e}function ef(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case En:case cn:e="ENVMAP_TYPE_CUBE";break;case Bn:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tf(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cn:e="ENVMAP_MODE_REFRACTION";break}return e}function nf(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Io:e="ENVMAP_BLENDING_MULTIPLY";break;case Uo:e="ENVMAP_BLENDING_MIX";break;case Lo:e="ENVMAP_BLENDING_ADD";break}return e}function af(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function sf(i,e,t,n){const a=i.getContext(),s=t.defines;let o=t.vertexShader,r=t.fragmentShader;const l=Jd(t),c=ef(t),d=tf(t),u=nf(t),p=af(t),_=$d(t),b=Xd(s),x=a.createProgram();let h,f,C=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(pn).join(`
`),h.length>0&&(h+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b].filter(pn).join(`
`),f.length>0&&(f+=`
`)):(h=[Pa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pn).join(`
`),f=[Pa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,b,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ht?"#define TONE_MAPPING":"",t.toneMapping!==Ht?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Ht?Vd("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,zd("linearToOutputTexel",t.outputColorSpace),Wd(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pn).join(`
`)),o=mi(o),o=Ca(o,t),o=Ra(o,t),r=mi(r),r=Ca(r,t),r=Ra(r,t),o=wa(o),r=wa(r),t.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,h=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,f=["#define varying in",t.glslVersion===sa?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=C+h+o,E=C+f+r,B=ba(a,a.VERTEX_SHADER,M),L=ba(a,a.FRAGMENT_SHADER,E);a.attachShader(x,B),a.attachShader(x,L),t.index0AttributeName!==void 0?a.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){const X=a.getProgramInfoLog(x).trim(),z=a.getShaderInfoLog(B).trim(),Y=a.getShaderInfoLog(L).trim();let Z=!0,O=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,x,B,L);else{const te=ya(a,B,"vertex"),V=ya(a,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+te+`
`+V)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(z===""||Y==="")&&(O=!1);O&&(P.diagnostics={runnable:Z,programLog:X,vertexShader:{log:z,prefix:h},fragmentShader:{log:Y,prefix:f}})}a.deleteShader(B),a.deleteShader(L),H=new Dn(a,x),S=Yd(a,x)}let H;this.getUniforms=function(){return H===void 0&&A(this),H};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=a.getProgramParameter(x,Bd)),v},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hd++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=B,this.fragmentShader=L,this}let of=0;class rf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new lf(e),t.set(e,n)),n}}class lf{constructor(e){this.id=of++,this.code=e,this.usedTimes=0}}function cf(i,e,t,n,a,s,o){const r=new To,l=new rf,c=new Set,d=[],u=a.logarithmicDepthBuffer,p=a.vertexTextures;let _=a.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function h(S,v,P,X,z){const Y=X.fog,Z=z.geometry,O=S.isMeshStandardMaterial?X.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),V=te&&te.mapping===Bn?te.image.height:null,ge=b[S.type];S.precision!==null&&(_=a.getMaxPrecision(S.precision),_!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",_,"instead."));const Ee=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,De=Ee!==void 0?Ee.length:0;let ze=0;Z.morphAttributes.position!==void 0&&(ze=1),Z.morphAttributes.normal!==void 0&&(ze=2),Z.morphAttributes.color!==void 0&&(ze=3);let ne,G,ee,de;if(ge){const je=Lt[ge];ne=je.vertexShader,G=je.fragmentShader}else ne=S.vertexShader,G=S.fragmentShader,l.update(S),ee=l.getVertexShaderID(S),de=l.getFragmentShaderID(S);const ae=i.getRenderTarget(),ye=i.state.buffers.depth.getReversed(),we=z.isInstancedMesh===!0,Oe=z.isBatchedMesh===!0,it=!!S.map,Ve=!!S.matcap,ot=!!te,y=!!S.aoMap,At=!!S.lightMap,Be=!!S.bumpMap,He=!!S.normalMap,Se=!!S.displacementMap,Qe=!!S.emissiveMap,_e=!!S.metalnessMap,T=!!S.roughnessMap,m=S.anisotropy>0,I=S.clearcoat>0,q=S.dispersion>0,j=S.iridescence>0,$=S.sheen>0,ve=S.transmission>0,re=m&&!!S.anisotropyMap,ue=I&&!!S.clearcoatMap,We=I&&!!S.clearcoatNormalMap,J=I&&!!S.clearcoatRoughnessMap,he=j&&!!S.iridescenceMap,be=j&&!!S.iridescenceThicknessMap,Ce=$&&!!S.sheenColorMap,pe=$&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,Ie=!!S.specularColorMap,Ze=!!S.specularIntensityMap,R=ve&&!!S.transmissionMap,se=ve&&!!S.thicknessMap,k=!!S.gradientMap,K=!!S.alphaMap,ce=S.alphaTest>0,le=!!S.alphaHash,Le=!!S.extensions;let at=Ht;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(at=i.toneMapping);const mt={shaderID:ge,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:G,defines:S.defines,customVertexShaderID:ee,customFragmentShaderID:de,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:_,batching:Oe,batchingColor:Oe&&z._colorsTexture!==null,instancing:we,instancingColor:we&&z.instanceColor!==null,instancingMorph:we&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:On,alphaToCoverage:!!S.alphaToCoverage,map:it,matcap:Ve,envMap:ot,envMapMode:ot&&te.mapping,envMapCubeUVHeight:V,aoMap:y,lightMap:At,bumpMap:Be,normalMap:He,displacementMap:p&&Se,emissiveMap:Qe,normalMapObjectSpace:He&&S.normalMapType===mo,normalMapTangentSpace:He&&S.normalMapType===po,metalnessMap:_e,roughnessMap:T,anisotropy:m,anisotropyMap:re,clearcoat:I,clearcoatMap:ue,clearcoatNormalMap:We,clearcoatRoughnessMap:J,dispersion:q,iridescence:j,iridescenceMap:he,iridescenceThicknessMap:be,sheen:$,sheenColorMap:Ce,sheenRoughnessMap:pe,specularMap:Ge,specularColorMap:Ie,specularIntensityMap:Ze,transmission:ve,transmissionMap:R,thicknessMap:se,gradientMap:k,opaque:S.transparent===!1&&S.blending===Pn&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:ce,alphaHash:le,combine:S.combine,mapUv:it&&x(S.map.channel),aoMapUv:y&&x(S.aoMap.channel),lightMapUv:At&&x(S.lightMap.channel),bumpMapUv:Be&&x(S.bumpMap.channel),normalMapUv:He&&x(S.normalMap.channel),displacementMapUv:Se&&x(S.displacementMap.channel),emissiveMapUv:Qe&&x(S.emissiveMap.channel),metalnessMapUv:_e&&x(S.metalnessMap.channel),roughnessMapUv:T&&x(S.roughnessMap.channel),anisotropyMapUv:re&&x(S.anisotropyMap.channel),clearcoatMapUv:ue&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:be&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:pe&&x(S.sheenRoughnessMap.channel),specularMapUv:Ge&&x(S.specularMap.channel),specularColorMapUv:Ie&&x(S.specularColorMap.channel),specularIntensityMapUv:Ze&&x(S.specularIntensityMap.channel),transmissionMapUv:R&&x(S.transmissionMap.channel),thicknessMapUv:se&&x(S.thicknessMap.channel),alphaMapUv:K&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(He||m),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(it||K),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ye,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:ze,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:it&&S.map.isVideoTexture===!0&&ct.getTransfer(S.map.colorSpace)===et,decodeVideoTextureEmissive:Qe&&S.emissiveMap.isVideoTexture===!0&&ct.getTransfer(S.emissiveMap.colorSpace)===et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===dt,flipSided:S.side===Rt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function f(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)v.push(P),v.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(C(v,S),M(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function C(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function M(S,v){r.disableAll(),v.supportsVertexTextures&&r.enable(0),v.instancing&&r.enable(1),v.instancingColor&&r.enable(2),v.instancingMorph&&r.enable(3),v.matcap&&r.enable(4),v.envMap&&r.enable(5),v.normalMapObjectSpace&&r.enable(6),v.normalMapTangentSpace&&r.enable(7),v.clearcoat&&r.enable(8),v.iridescence&&r.enable(9),v.alphaTest&&r.enable(10),v.vertexColors&&r.enable(11),v.vertexAlphas&&r.enable(12),v.vertexUv1s&&r.enable(13),v.vertexUv2s&&r.enable(14),v.vertexUv3s&&r.enable(15),v.vertexTangents&&r.enable(16),v.anisotropy&&r.enable(17),v.alphaHash&&r.enable(18),v.batching&&r.enable(19),v.dispersion&&r.enable(20),v.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),v.fog&&r.enable(0),v.useFog&&r.enable(1),v.flatShading&&r.enable(2),v.logarithmicDepthBuffer&&r.enable(3),v.reverseDepthBuffer&&r.enable(4),v.skinning&&r.enable(5),v.morphTargets&&r.enable(6),v.morphNormals&&r.enable(7),v.morphColors&&r.enable(8),v.premultipliedAlpha&&r.enable(9),v.shadowMapEnabled&&r.enable(10),v.doubleSided&&r.enable(11),v.flipSided&&r.enable(12),v.useDepthPacking&&r.enable(13),v.dithering&&r.enable(14),v.transmission&&r.enable(15),v.sheen&&r.enable(16),v.opaque&&r.enable(17),v.pointsUvs&&r.enable(18),v.decodeVideoTexture&&r.enable(19),v.decodeVideoTextureEmissive&&r.enable(20),v.alphaToCoverage&&r.enable(21),S.push(r.mask)}function E(S){const v=b[S.type];let P;if(v){const X=Lt[v];P=ho.clone(X.uniforms)}else P=S.uniforms;return P}function B(S,v){let P;for(let X=0,z=d.length;X<z;X++){const Y=d[X];if(Y.cacheKey===v){P=Y,++P.usedTimes;break}}return P===void 0&&(P=new sf(i,v,S,s),d.push(P)),P}function L(S){if(--S.usedTimes===0){const v=d.indexOf(S);d[v]=d[d.length-1],d.pop(),S.destroy()}}function A(S){l.remove(S)}function H(){l.dispose()}return{getParameters:h,getProgramCacheKey:f,getUniforms:E,acquireProgram:B,releaseProgram:L,releaseShaderCache:A,programs:d,dispose:H}}function df(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function a(o,r,l){i.get(o)[r]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:s}}function ff(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Da(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function La(){const i=[];let e=0;const t=[],n=[],a=[];function s(){e=0,t.length=0,n.length=0,a.length=0}function o(u,p,_,b,x,h){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:_,groupOrder:b,renderOrder:u.renderOrder,z:x,group:h},i[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=_,f.groupOrder=b,f.renderOrder=u.renderOrder,f.z=x,f.group=h),e++,f}function r(u,p,_,b,x,h){const f=o(u,p,_,b,x,h);_.transmission>0?n.push(f):_.transparent===!0?a.push(f):t.push(f)}function l(u,p,_,b,x,h){const f=o(u,p,_,b,x,h);_.transmission>0?n.unshift(f):_.transparent===!0?a.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||ff),n.length>1&&n.sort(p||Da),a.length>1&&a.sort(p||Da)}function d(){for(let u=e,p=i.length;u<p;u++){const _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:a,init:s,push:r,unshift:l,finish:d,sort:c}}function uf(){let i=new WeakMap;function e(n,a){const s=i.get(n);let o;return s===void 0?(o=new La,i.set(n,[o])):a>=s.length?(o=new La,s.push(o)):o=s[a],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function hf(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new xe,color:new Ne};break;case"SpotLight":t={position:new xe,direction:new xe,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new xe,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new xe,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new xe,halfWidth:new xe,halfHeight:new xe};break}return i[e.id]=t,t}}}function pf(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let mf=0;function gf(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vf(i){const e=new hf,t=pf(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new xe);const a=new xe,s=new rn,o=new rn;function r(c){let d=0,u=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let _=0,b=0,x=0,h=0,f=0,C=0,M=0,E=0,B=0,L=0,A=0;c.sort(gf);for(let S=0,v=c.length;S<v;S++){const P=c[S],X=P.color,z=P.intensity,Y=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=X.r*z,u+=X.g*z,p+=X.b*z;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],z);A++}else if(P.isDirectionalLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const te=P.shadow,V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[_]=V,n.directionalShadowMap[_]=Z,n.directionalShadowMatrix[_]=P.shadow.matrix,C++}n.directional[_]=O,_++}else if(P.isSpotLight){const O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(X).multiplyScalar(z),O.distance=Y,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[x]=O;const te=P.shadow;if(P.map&&(n.spotLightMap[B]=P.map,B++,te.updateMatrices(P),P.castShadow&&L++),n.spotLightMatrix[x]=te.matrix,P.castShadow){const V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=Z,E++}x++}else if(P.isRectAreaLight){const O=e.get(P);O.color.copy(X).multiplyScalar(z),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[h]=O,h++}else if(P.isPointLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){const te=P.shadow,V=t.get(P);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[b]=V,n.pointShadowMap[b]=Z,n.pointShadowMatrix[b]=P.shadow.matrix,M++}n.point[b]=O,b++}else if(P.isHemisphereLight){const O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(z),O.groundColor.copy(P.groundColor).multiplyScalar(z),n.hemi[f]=O,f++}}h>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=p;const H=n.hash;(H.directionalLength!==_||H.pointLength!==b||H.spotLength!==x||H.rectAreaLength!==h||H.hemiLength!==f||H.numDirectionalShadows!==C||H.numPointShadows!==M||H.numSpotShadows!==E||H.numSpotMaps!==B||H.numLightProbes!==A)&&(n.directional.length=_,n.spot.length=x,n.rectArea.length=h,n.point.length=b,n.hemi.length=f,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=E+B-L,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,H.directionalLength=_,H.pointLength=b,H.spotLength=x,H.rectAreaLength=h,H.hemiLength=f,H.numDirectionalShadows=C,H.numPointShadows=M,H.numSpotShadows=E,H.numSpotMaps=B,H.numLightProbes=A,n.version=mf++)}function l(c,d){let u=0,p=0,_=0,b=0,x=0;const h=d.matrixWorldInverse;for(let f=0,C=c.length;f<C;f++){const M=c[f];if(M.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(h),u++}else if(M.isSpotLight){const E=n.spot[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(h),_++}else if(M.isRectAreaLight){const E=n.rectArea[b];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),o.identity(),s.copy(M.matrixWorld),s.premultiply(h),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),b++}else if(M.isPointLight){const E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(h),p++}else if(M.isHemisphereLight){const E=n.hemi[x];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(h),x++}}}return{setup:r,setupView:l,state:n}}function Ua(i){const e=new vf(i),t=[],n=[];function a(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function r(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:r,setupLightsView:l,pushLight:s,pushShadow:o}}function _f(i){let e=new WeakMap;function t(a,s=0){const o=e.get(a);let r;return o===void 0?(r=new Ua(i),e.set(a,[r])):s>=o.length?(r=new Ua(i),o.push(r)):r=o[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}const Sf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tf=`uniform sampler2D shadow_pass;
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
}`;function Mf(i,e,t){let n=new Oa;const a=new Tt,s=new Tt,o=new xt,r=new Ks({depthPacking:js}),l=new Zs,c={},d=t.maxTextureSize,u={[Sn]:Rt,[Rt]:Sn,[dt]:dt},p=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:Sf,fragmentShader:Tf}),_=p.clone();_.defines.HORIZONTAL_PASS=1;const b=new vi;b.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ae(b,p),h=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let f=this.type;this.render=function(L,A,H){if(h.enabled===!1||h.autoUpdate===!1&&h.needsUpdate===!1||L.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Kt),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const z=f!==Ft&&this.type===Ft,Y=f===Ft&&this.type!==Ft;for(let Z=0,O=L.length;Z<O;Z++){const te=L[Z],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;a.copy(V.mapSize);const ge=V.getFrameExtents();if(a.multiply(ge),s.copy(V.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/ge.x),a.x=s.x*ge.x,V.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/ge.y),a.y=s.y*ge.y,V.mapSize.y=s.y)),V.map===null||z===!0||Y===!0){const De=this.type!==Ft?{minFilter:gn,magFilter:gn}:{};V.map!==null&&V.map.dispose(),V.map=new ln(a.x,a.y,De),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const Ee=V.getViewportCount();for(let De=0;De<Ee;De++){const ze=V.getViewport(De);o.set(s.x*ze.x,s.y*ze.y,s.x*ze.z,s.y*ze.w),X.viewport(o),V.updateMatrices(te,De),n=V.getFrustum(),E(A,H,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===Ft&&C(V,H),V.needsUpdate=!1}f=this.type,h.needsUpdate=!1,i.setRenderTarget(S,v,P)};function C(L,A){const H=e.update(x);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,_.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ln(a.x,a.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(A,null,H,p,x,null),_.uniforms.shadow_pass.value=L.mapPass.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(A,null,H,_,x,null)}function M(L,A,H,S){let v=null;const P=H.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(P!==void 0)v=P;else if(v=H.isPointLight===!0?l:r,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const X=v.uuid,z=A.uuid;let Y=c[X];Y===void 0&&(Y={},c[X]=Y);let Z=Y[z];Z===void 0&&(Z=v.clone(),Y[z]=Z,A.addEventListener("dispose",B)),v=Z}if(v.visible=A.visible,v.wireframe=A.wireframe,S===Ft?v.side=A.shadowSide!==null?A.shadowSide:A.side:v.side=A.shadowSide!==null?A.shadowSide:u[A.side],v.alphaMap=A.alphaMap,v.alphaTest=A.alphaTest,v.map=A.map,v.clipShadows=A.clipShadows,v.clippingPlanes=A.clippingPlanes,v.clipIntersection=A.clipIntersection,v.displacementMap=A.displacementMap,v.displacementScale=A.displacementScale,v.displacementBias=A.displacementBias,v.wireframeLinewidth=A.wireframeLinewidth,v.linewidth=A.linewidth,H.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const X=i.properties.get(v);X.light=H}return v}function E(L,A,H,S,v){if(L.visible===!1)return;if(L.layers.test(A.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&v===Ft)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,L.matrixWorld);const z=e.update(L),Y=L.material;if(Array.isArray(Y)){const Z=z.groups;for(let O=0,te=Z.length;O<te;O++){const V=Z[O],ge=Y[V.materialIndex];if(ge&&ge.visible){const Ee=M(L,ge,S,v);L.onBeforeShadow(i,L,A,H,z,Ee,V),i.renderBufferDirect(H,null,z,Ee,L,V),L.onAfterShadow(i,L,A,H,z,Ee,V)}}}else if(Y.visible){const Z=M(L,Y,S,v);L.onBeforeShadow(i,L,A,H,z,Z,null),i.renderBufferDirect(H,null,z,Z,L,null),L.onAfterShadow(i,L,A,H,z,Z,null)}}const X=L.children;for(let z=0,Y=X.length;z<Y;z++)E(X[z],A,H,S,v)}function B(L){L.target.removeEventListener("dispose",B);for(const H in c){const S=c[H],v=L.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const Ef={[ui]:fi,[di]:ri,[ci]:oi,[Un]:li,[fi]:ui,[ri]:di,[oi]:ci,[li]:Un};function xf(i,e){function t(){let R=!1;const se=new xt;let k=null;const K=new xt(0,0,0,0);return{setMask:function(ce){k!==ce&&!R&&(i.colorMask(ce,ce,ce,ce),k=ce)},setLocked:function(ce){R=ce},setClear:function(ce,le,Le,at,mt){mt===!0&&(ce*=at,le*=at,Le*=at),se.set(ce,le,Le,at),K.equals(se)===!1&&(i.clearColor(ce,le,Le,at),K.copy(se))},reset:function(){R=!1,k=null,K.set(-1,0,0,0)}}}function n(){let R=!1,se=!1,k=null,K=null,ce=null;return{setReversed:function(le){if(se!==le){const Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const at=ce;ce=null,this.setClear(at)}se=le},getReversed:function(){return se},setTest:function(le){le?ae(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(le){k!==le&&!R&&(i.depthMask(le),k=le)},setFunc:function(le){if(se&&(le=Ef[le]),K!==le){switch(le){case ui:i.depthFunc(i.NEVER);break;case fi:i.depthFunc(i.ALWAYS);break;case di:i.depthFunc(i.LESS);break;case Un:i.depthFunc(i.LEQUAL);break;case ci:i.depthFunc(i.EQUAL);break;case li:i.depthFunc(i.GEQUAL);break;case ri:i.depthFunc(i.GREATER);break;case oi:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=le}},setLocked:function(le){R=le},setClear:function(le){ce!==le&&(se&&(le=1-le),i.clearDepth(le),ce=le)},reset:function(){R=!1,k=null,K=null,ce=null,se=!1}}}function a(){let R=!1,se=null,k=null,K=null,ce=null,le=null,Le=null,at=null,mt=null;return{setTest:function(je){R||(je?ae(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(je){se!==je&&!R&&(i.stencilMask(je),se=je)},setFunc:function(je,wt,Ut){(k!==je||K!==wt||ce!==Ut)&&(i.stencilFunc(je,wt,Ut),k=je,K=wt,ce=Ut)},setOp:function(je,wt,Ut){(le!==je||Le!==wt||at!==Ut)&&(i.stencilOp(je,wt,Ut),le=je,Le=wt,at=Ut)},setLocked:function(je){R=je},setClear:function(je){mt!==je&&(i.clearStencil(je),mt=je)},reset:function(){R=!1,se=null,k=null,K=null,ce=null,le=null,Le=null,at=null,mt=null}}}const s=new t,o=new n,r=new a,l=new WeakMap,c=new WeakMap;let d={},u={},p=new WeakMap,_=[],b=null,x=!1,h=null,f=null,C=null,M=null,E=null,B=null,L=null,A=new Ne(0,0,0),H=0,S=!1,v=null,P=null,X=null,z=null,Y=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,te=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=te>=2);let ge=null,Ee={};const De=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),ne=new xt().fromArray(De),G=new xt().fromArray(ze);function ee(R,se,k,K){const ce=new Uint8Array(4),le=i.createTexture();i.bindTexture(R,le),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<k;Le++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(se+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return le}const de={};de[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),ae(i.DEPTH_TEST),o.setFunc(Un),Be(!1),He(Ji),ae(i.CULL_FACE),y(Kt);function ae(R){d[R]!==!0&&(i.enable(R),d[R]=!0)}function ye(R){d[R]!==!1&&(i.disable(R),d[R]=!1)}function we(R,se){return u[R]!==se?(i.bindFramebuffer(R,se),u[R]=se,R===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=se),R===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Oe(R,se){let k=_,K=!1;if(R){k=p.get(se),k===void 0&&(k=[],p.set(se,k));const ce=R.textures;if(k.length!==ce.length||k[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Le=ce.length;le<Le;le++)k[le]=i.COLOR_ATTACHMENT0+le;k.length=ce.length,K=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,K=!0);K&&i.drawBuffers(k)}function it(R){return b!==R?(i.useProgram(R),b=R,!0):!1}const Ve={[un]:i.FUNC_ADD,[Ms]:i.FUNC_SUBTRACT,[Ts]:i.FUNC_REVERSE_SUBTRACT};Ve[Fo]=i.MIN,Ve[No]=i.MAX;const ot={[Ns]:i.ZERO,[Fs]:i.ONE,[Is]:i.SRC_COLOR,[Us]:i.SRC_ALPHA,[Ls]:i.SRC_ALPHA_SATURATE,[Ds]:i.DST_COLOR,[Ps]:i.DST_ALPHA,[ws]:i.ONE_MINUS_SRC_COLOR,[Rs]:i.ONE_MINUS_SRC_ALPHA,[Cs]:i.ONE_MINUS_DST_COLOR,[ys]:i.ONE_MINUS_DST_ALPHA,[As]:i.CONSTANT_COLOR,[bs]:i.ONE_MINUS_CONSTANT_COLOR,[xs]:i.CONSTANT_ALPHA,[Es]:i.ONE_MINUS_CONSTANT_ALPHA};function y(R,se,k,K,ce,le,Le,at,mt,je){if(R===Kt){x===!0&&(ye(i.BLEND),x=!1);return}if(x===!1&&(ae(i.BLEND),x=!0),R!==fo){if(R!==h||je!==S){if((f!==un||E!==un)&&(i.blendEquation(i.FUNC_ADD),f=un,E=un),je)switch(R){case Pn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.ONE,i.ONE);break;case ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ea:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case na:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ta:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ea:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}C=null,M=null,B=null,L=null,A.set(0,0,0),H=0,h=R,S=je}return}ce=ce||se,le=le||k,Le=Le||K,(se!==f||ce!==E)&&(i.blendEquationSeparate(Ve[se],Ve[ce]),f=se,E=ce),(k!==C||K!==M||le!==B||Le!==L)&&(i.blendFuncSeparate(ot[k],ot[K],ot[le],ot[Le]),C=k,M=K,B=le,L=Le),(at.equals(A)===!1||mt!==H)&&(i.blendColor(at.r,at.g,at.b,mt),A.copy(at),H=mt),h=R,S=!1}function At(R,se){R.side===dt?ye(i.CULL_FACE):ae(i.CULL_FACE);let k=R.side===Rt;se&&(k=!k),Be(k),R.blending===Pn&&R.transparent===!1?y(Kt):y(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),s.setMask(R.colorWrite);const K=R.stencilWrite;r.setTest(K),K&&(r.setMask(R.stencilWriteMask),r.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),r.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Qe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(R){v!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),v=R)}function He(R){R!==lo?(ae(i.CULL_FACE),R!==P&&(R===Ji?i.cullFace(i.BACK):R===co?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),P=R}function Se(R){R!==X&&(O&&i.lineWidth(R),X=R)}function Qe(R,se,k){R?(ae(i.POLYGON_OFFSET_FILL),(z!==se||Y!==k)&&(i.polygonOffset(se,k),z=se,Y=k)):ye(i.POLYGON_OFFSET_FILL)}function _e(R){R?ae(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function T(R){R===void 0&&(R=i.TEXTURE0+Z-1),ge!==R&&(i.activeTexture(R),ge=R)}function m(R,se,k){k===void 0&&(ge===null?k=i.TEXTURE0+Z-1:k=ge);let K=Ee[k];K===void 0&&(K={type:void 0,texture:void 0},Ee[k]=K),(K.type!==R||K.texture!==se)&&(ge!==k&&(i.activeTexture(k),ge=k),i.bindTexture(R,se||de[R]),K.type=R,K.texture=se)}function I(){const R=Ee[ge];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ve(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ue(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function J(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function be(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ce(R){ne.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),ne.copy(R))}function pe(R){G.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),G.copy(R))}function Ge(R,se){let k=c.get(se);k===void 0&&(k=new WeakMap,c.set(se,k));let K=k.get(R);K===void 0&&(K=i.getUniformBlockIndex(se,R.name),k.set(R,K))}function Ie(R,se){const K=c.get(se).get(R);l.get(se)!==K&&(i.uniformBlockBinding(se,K,R.__bindingPointIndex),l.set(se,K))}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ge=null,Ee={},u={},p=new WeakMap,_=[],b=null,x=!1,h=null,f=null,C=null,M=null,E=null,B=null,L=null,A=new Ne(0,0,0),H=0,S=!1,v=null,P=null,X=null,z=null,Y=null,ne.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:ae,disable:ye,bindFramebuffer:we,drawBuffers:Oe,useProgram:it,setBlending:y,setMaterial:At,setFlipSided:Be,setCullFace:He,setLineWidth:Se,setPolygonOffset:Qe,setScissorTest:_e,activeTexture:T,bindTexture:m,unbindTexture:I,compressedTexImage2D:q,compressedTexImage3D:j,texImage2D:he,texImage3D:be,updateUBOMapping:Ge,uniformBlockBinding:Ie,texStorage2D:We,texStorage3D:J,texSubImage2D:$,texSubImage3D:ve,compressedTexSubImage2D:re,compressedTexSubImage3D:ue,scissor:Ce,viewport:pe,reset:Ze}}function bf(i,e,t,n,a,s,o){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,d=new WeakMap;let u;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(T,m){return _?new OffscreenCanvas(T,m):Do("canvas")}function x(T,m,I){let q=1;const j=_e(T);if((j.width>I||j.height>I)&&(q=I/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const $=Math.floor(q*j.width),ve=Math.floor(q*j.height);u===void 0&&(u=b($,ve));const re=m?b($,ve):u;return re.width=$,re.height=ve,re.getContext("2d").drawImage(T,0,0,$,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+ve+")."),re}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function h(T){return T.generateMipmaps}function f(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,m,I,q,j=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=m;if(m===i.RED&&(I===i.FLOAT&&($=i.R32F),I===i.HALF_FLOAT&&($=i.R16F),I===i.UNSIGNED_BYTE&&($=i.R8)),m===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&($=i.R8UI),I===i.UNSIGNED_SHORT&&($=i.R16UI),I===i.UNSIGNED_INT&&($=i.R32UI),I===i.BYTE&&($=i.R8I),I===i.SHORT&&($=i.R16I),I===i.INT&&($=i.R32I)),m===i.RG&&(I===i.FLOAT&&($=i.RG32F),I===i.HALF_FLOAT&&($=i.RG16F),I===i.UNSIGNED_BYTE&&($=i.RG8)),m===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&($=i.RG8UI),I===i.UNSIGNED_SHORT&&($=i.RG16UI),I===i.UNSIGNED_INT&&($=i.RG32UI),I===i.BYTE&&($=i.RG8I),I===i.SHORT&&($=i.RG16I),I===i.INT&&($=i.RG32I)),m===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&($=i.RGB8UI),I===i.UNSIGNED_SHORT&&($=i.RGB16UI),I===i.UNSIGNED_INT&&($=i.RGB32UI),I===i.BYTE&&($=i.RGB8I),I===i.SHORT&&($=i.RGB16I),I===i.INT&&($=i.RGB32I)),m===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&($=i.RGBA8UI),I===i.UNSIGNED_SHORT&&($=i.RGBA16UI),I===i.UNSIGNED_INT&&($=i.RGBA32UI),I===i.BYTE&&($=i.RGBA8I),I===i.SHORT&&($=i.RGBA16I),I===i.INT&&($=i.RGBA32I)),m===i.RGB&&I===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),m===i.RGBA){const ve=j?Za:ct.getTransfer(q);I===i.FLOAT&&($=i.RGBA32F),I===i.HALF_FLOAT&&($=i.RGBA16F),I===i.UNSIGNED_BYTE&&($=ve===et?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function E(T,m){let I;return T?m===null||m===Mn||m===Tn?I=i.DEPTH24_STENCIL8:m===qt?I=i.DEPTH32F_STENCIL8:m===In&&(I=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):m===null||m===Mn||m===Tn?I=i.DEPTH_COMPONENT24:m===qt?I=i.DEPTH_COMPONENT32F:m===In&&(I=i.DEPTH_COMPONENT16),I}function B(T,m){return h(T)===!0||T.isFramebufferTexture&&T.minFilter!==gn&&T.minFilter!==sn?Math.log2(Math.max(m.width,m.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?m.mipmaps.length:1}function L(T){const m=T.target;m.removeEventListener("dispose",L),H(m),m.isVideoTexture&&d.delete(m)}function A(T){const m=T.target;m.removeEventListener("dispose",A),v(m)}function H(T){const m=n.get(T);if(m.__webglInit===void 0)return;const I=T.source,q=p.get(I);if(q){const j=q[m.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(T),Object.keys(q).length===0&&p.delete(I)}n.remove(T)}function S(T){const m=n.get(T);i.deleteTexture(m.__webglTexture);const I=T.source,q=p.get(I);delete q[m.__cacheKey],o.memory.textures--}function v(T){const m=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(m.__webglFramebuffer[q]))for(let j=0;j<m.__webglFramebuffer[q].length;j++)i.deleteFramebuffer(m.__webglFramebuffer[q][j]);else i.deleteFramebuffer(m.__webglFramebuffer[q]);m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer[q])}else{if(Array.isArray(m.__webglFramebuffer))for(let q=0;q<m.__webglFramebuffer.length;q++)i.deleteFramebuffer(m.__webglFramebuffer[q]);else i.deleteFramebuffer(m.__webglFramebuffer);if(m.__webglDepthbuffer&&i.deleteRenderbuffer(m.__webglDepthbuffer),m.__webglMultisampledFramebuffer&&i.deleteFramebuffer(m.__webglMultisampledFramebuffer),m.__webglColorRenderbuffer)for(let q=0;q<m.__webglColorRenderbuffer.length;q++)m.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(m.__webglColorRenderbuffer[q]);m.__webglDepthRenderbuffer&&i.deleteRenderbuffer(m.__webglDepthRenderbuffer)}const I=T.textures;for(let q=0,j=I.length;q<j;q++){const $=n.get(I[q]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(I[q])}n.remove(T)}let P=0;function X(){P=0}function z(){const T=P;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),P+=1,T}function Y(T){const m=[];return m.push(T.wrapS),m.push(T.wrapT),m.push(T.wrapR||0),m.push(T.magFilter),m.push(T.minFilter),m.push(T.anisotropy),m.push(T.internalFormat),m.push(T.format),m.push(T.type),m.push(T.generateMipmaps),m.push(T.premultiplyAlpha),m.push(T.flipY),m.push(T.unpackAlignment),m.push(T.colorSpace),m.join()}function Z(T,m){const I=n.get(T);if(T.isVideoTexture&&Se(T),T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version){const q=T.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(I,T,m);return}}t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+m)}function O(T,m){const I=n.get(T);if(T.version>0&&I.__version!==T.version){G(I,T,m);return}t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+m)}function te(T,m){const I=n.get(T);if(T.version>0&&I.__version!==T.version){G(I,T,m);return}t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+m)}function V(T,m){const I=n.get(T);if(T.version>0&&I.__version!==T.version){ee(I,T,m);return}t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+m)}const ge={[Hs]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[Os]:i.MIRRORED_REPEAT},Ee={[gn]:i.NEAREST,[Gs]:i.NEAREST_MIPMAP_NEAREST,[An]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[zn]:i.LINEAR_MIPMAP_NEAREST,[hn]:i.LINEAR_MIPMAP_LINEAR},De={[Ys]:i.NEVER,[Xs]:i.ALWAYS,[$s]:i.LESS,[Ha]:i.LEQUAL,[Ws]:i.EQUAL,[Vs]:i.GEQUAL,[zs]:i.GREATER,[ks]:i.NOTEQUAL};function ze(T,m){if(m.type===qt&&e.has("OES_texture_float_linear")===!1&&(m.magFilter===sn||m.magFilter===zn||m.magFilter===An||m.magFilter===hn||m.minFilter===sn||m.minFilter===zn||m.minFilter===An||m.minFilter===hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ge[m.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ge[m.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ge[m.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ee[m.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ee[m.minFilter]),m.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,De[m.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(m.magFilter===gn||m.minFilter!==An&&m.minFilter!==hn||m.type===qt&&e.has("OES_texture_float_linear")===!1)return;if(m.anisotropy>1||n.get(m).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(m.anisotropy,a.getMaxAnisotropy())),n.get(m).__currentAnisotropy=m.anisotropy}}}function ne(T,m){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,m.addEventListener("dispose",L));const q=m.source;let j=p.get(q);j===void 0&&(j={},p.set(q,j));const $=Y(m);if($!==T.__cacheKey){j[$]===void 0&&(j[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,I=!0),j[$].usedTimes++;const ve=j[T.__cacheKey];ve!==void 0&&(j[T.__cacheKey].usedTimes--,ve.usedTimes===0&&S(m)),T.__cacheKey=$,T.__webglTexture=j[$].texture}return I}function G(T,m,I){let q=i.TEXTURE_2D;(m.isDataArrayTexture||m.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),m.isData3DTexture&&(q=i.TEXTURE_3D);const j=ne(T,m),$=m.source;t.bindTexture(q,T.__webglTexture,i.TEXTURE0+I);const ve=n.get($);if($.version!==ve.__version||j===!0){t.activeTexture(i.TEXTURE0+I);const re=ct.getPrimaries(ct.workingColorSpace),ue=m.colorSpace===an?null:ct.getPrimaries(m.colorSpace),We=m.colorSpace===an||re===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let J=x(m.image,!1,a.maxTextureSize);J=Qe(m,J);const he=s.convert(m.format,m.colorSpace),be=s.convert(m.type);let Ce=M(m.internalFormat,he,be,m.colorSpace,m.isVideoTexture);ze(q,m);let pe;const Ge=m.mipmaps,Ie=m.isVideoTexture!==!0,Ze=ve.__version===void 0||j===!0,R=$.dataReady,se=B(m,J);if(m.isDepthTexture)Ce=E(m.format===Ln,m.type),Ze&&(Ie?t.texStorage2D(i.TEXTURE_2D,1,Ce,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,Ce,J.width,J.height,0,he,be,null));else if(m.isDataTexture)if(Ge.length>0){Ie&&Ze&&t.texStorage2D(i.TEXTURE_2D,se,Ce,Ge[0].width,Ge[0].height);for(let k=0,K=Ge.length;k<K;k++)pe=Ge[k],Ie?R&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,pe.width,pe.height,he,be,pe.data):t.texImage2D(i.TEXTURE_2D,k,Ce,pe.width,pe.height,0,he,be,pe.data);m.generateMipmaps=!1}else Ie?(Ze&&t.texStorage2D(i.TEXTURE_2D,se,Ce,J.width,J.height),R&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,J.width,J.height,he,be,J.data)):t.texImage2D(i.TEXTURE_2D,0,Ce,J.width,J.height,0,he,be,J.data);else if(m.isCompressedTexture)if(m.isCompressedArrayTexture){Ie&&Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ce,Ge[0].width,Ge[0].height,J.depth);for(let k=0,K=Ge.length;k<K;k++)if(pe=Ge[k],m.format!==Nt)if(he!==null)if(Ie){if(R)if(m.layerUpdates.size>0){const ce=aa(pe.width,pe.height,m.format,m.type);for(const le of m.layerUpdates){const Le=pe.data.subarray(le*ce/pe.data.BYTES_PER_ELEMENT,(le+1)*ce/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,le,pe.width,pe.height,1,he,Le)}m.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,pe.width,pe.height,J.depth,he,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,Ce,pe.width,pe.height,J.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ie?R&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,pe.width,pe.height,J.depth,he,be,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,k,Ce,pe.width,pe.height,J.depth,0,he,be,pe.data)}else{Ie&&Ze&&t.texStorage2D(i.TEXTURE_2D,se,Ce,Ge[0].width,Ge[0].height);for(let k=0,K=Ge.length;k<K;k++)pe=Ge[k],m.format!==Nt?he!==null?Ie?R&&t.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,pe.width,pe.height,he,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,k,Ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ie?R&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,pe.width,pe.height,he,be,pe.data):t.texImage2D(i.TEXTURE_2D,k,Ce,pe.width,pe.height,0,he,be,pe.data)}else if(m.isDataArrayTexture)if(Ie){if(Ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ce,J.width,J.height,J.depth),R)if(m.layerUpdates.size>0){const k=aa(J.width,J.height,m.format,m.type);for(const K of m.layerUpdates){const ce=J.data.subarray(K*k/J.data.BYTES_PER_ELEMENT,(K+1)*k/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,J.width,J.height,1,he,be,ce)}m.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,he,be,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,J.width,J.height,J.depth,0,he,be,J.data);else if(m.isData3DTexture)Ie?(Ze&&t.texStorage3D(i.TEXTURE_3D,se,Ce,J.width,J.height,J.depth),R&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,he,be,J.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,J.width,J.height,J.depth,0,he,be,J.data);else if(m.isFramebufferTexture){if(Ze)if(Ie)t.texStorage2D(i.TEXTURE_2D,se,Ce,J.width,J.height);else{let k=J.width,K=J.height;for(let ce=0;ce<se;ce++)t.texImage2D(i.TEXTURE_2D,ce,Ce,k,K,0,he,be,null),k>>=1,K>>=1}}else if(Ge.length>0){if(Ie&&Ze){const k=_e(Ge[0]);t.texStorage2D(i.TEXTURE_2D,se,Ce,k.width,k.height)}for(let k=0,K=Ge.length;k<K;k++)pe=Ge[k],Ie?R&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,he,be,pe):t.texImage2D(i.TEXTURE_2D,k,Ce,he,be,pe);m.generateMipmaps=!1}else if(Ie){if(Ze){const k=_e(J);t.texStorage2D(i.TEXTURE_2D,se,Ce,k.width,k.height)}R&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,be,J)}else t.texImage2D(i.TEXTURE_2D,0,Ce,he,be,J);h(m)&&f(q),ve.__version=$.version,m.onUpdate&&m.onUpdate(m)}T.__version=m.version}function ee(T,m,I){if(m.image.length!==6)return;const q=ne(T,m),j=m.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+I);const $=n.get(j);if(j.version!==$.__version||q===!0){t.activeTexture(i.TEXTURE0+I);const ve=ct.getPrimaries(ct.workingColorSpace),re=m.colorSpace===an?null:ct.getPrimaries(m.colorSpace),ue=m.colorSpace===an||ve===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,m.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,m.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const We=m.isCompressedTexture||m.image[0].isCompressedTexture,J=m.image[0]&&m.image[0].isDataTexture,he=[];for(let K=0;K<6;K++)!We&&!J?he[K]=x(m.image[K],!0,a.maxCubemapSize):he[K]=J?m.image[K].image:m.image[K],he[K]=Qe(m,he[K]);const be=he[0],Ce=s.convert(m.format,m.colorSpace),pe=s.convert(m.type),Ge=M(m.internalFormat,Ce,pe,m.colorSpace),Ie=m.isVideoTexture!==!0,Ze=$.__version===void 0||q===!0,R=j.dataReady;let se=B(m,be);ze(i.TEXTURE_CUBE_MAP,m);let k;if(We){Ie&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,Ge,be.width,be.height);for(let K=0;K<6;K++){k=he[K].mipmaps;for(let ce=0;ce<k.length;ce++){const le=k[ce];m.format!==Nt?Ce!==null?Ie?R&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,le.width,le.height,Ce,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,Ge,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ie?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,0,0,le.width,le.height,Ce,pe,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce,Ge,le.width,le.height,0,Ce,pe,le.data)}}}else{if(k=m.mipmaps,Ie&&Ze){k.length>0&&se++;const K=_e(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,Ge,K.width,K.height)}for(let K=0;K<6;K++)if(J){Ie?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,he[K].width,he[K].height,Ce,pe,he[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,he[K].width,he[K].height,0,Ce,pe,he[K].data);for(let ce=0;ce<k.length;ce++){const Le=k[ce].image[K].image;Ie?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,Le.width,Le.height,Ce,pe,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,Ge,Le.width,Le.height,0,Ce,pe,Le.data)}}else{Ie?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ce,pe,he[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,Ce,pe,he[K]);for(let ce=0;ce<k.length;ce++){const le=k[ce];Ie?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,0,0,Ce,pe,le.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ce+1,Ge,Ce,pe,le.image[K])}}}h(m)&&f(i.TEXTURE_CUBE_MAP),$.__version=j.version,m.onUpdate&&m.onUpdate(m)}T.__version=m.version}function de(T,m,I,q,j,$){const ve=s.convert(I.format,I.colorSpace),re=s.convert(I.type),ue=M(I.internalFormat,ve,re,I.colorSpace),We=n.get(m),J=n.get(I);if(J.__renderTarget=m,!We.__hasExternalTextures){const he=Math.max(1,m.width>>$),be=Math.max(1,m.height>>$);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,$,ue,he,be,m.depth,0,ve,re,null):t.texImage2D(j,$,ue,he,be,0,ve,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),He(m)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,j,J.__webglTexture,0,Be(m)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,j,J.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(T,m,I){if(i.bindRenderbuffer(i.RENDERBUFFER,T),m.depthBuffer){const q=m.depthTexture,j=q&&q.isDepthTexture?q.type:null,$=E(m.stencilBuffer,j),ve=m.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Be(m);He(m)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,$,m.width,m.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,$,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,$,m.width,m.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,T)}else{const q=m.textures;for(let j=0;j<q.length;j++){const $=q[j],ve=s.convert($.format,$.colorSpace),re=s.convert($.type),ue=M($.internalFormat,ve,re,$.colorSpace),We=Be(m);I&&He(m)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ue,m.width,m.height):He(m)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,ue,m.width,m.height):i.renderbufferStorage(i.RENDERBUFFER,ue,m.width,m.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(T,m){if(m&&m.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(m.depthTexture&&m.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(m.depthTexture);q.__renderTarget=m,(!q.__webglTexture||m.depthTexture.image.width!==m.width||m.depthTexture.image.height!==m.height)&&(m.depthTexture.image.width=m.width,m.depthTexture.image.height=m.height,m.depthTexture.needsUpdate=!0),Z(m.depthTexture,0);const j=q.__webglTexture,$=Be(m);if(m.depthTexture.format===gi)He(m)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(m.depthTexture.format===Ln)He(m)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function we(T){const m=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(m.__boundDepthTexture!==T.depthTexture){const q=T.depthTexture;if(m.__depthDisposeCallback&&m.__depthDisposeCallback(),q){const j=()=>{delete m.__boundDepthTexture,delete m.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),m.__depthDisposeCallback=j}m.__boundDepthTexture=q}if(T.depthTexture&&!m.__autoAllocateDepthBuffer){if(I)throw new Error("target.depthTexture not supported in Cube render targets");ye(m.__webglFramebuffer,T)}else if(I){m.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer[q]),m.__webglDepthbuffer[q]===void 0)m.__webglDepthbuffer[q]=i.createRenderbuffer(),ae(m.__webglDepthbuffer[q],T,!1);else{const j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=m.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,m.__webglFramebuffer),m.__webglDepthbuffer===void 0)m.__webglDepthbuffer=i.createRenderbuffer(),ae(m.__webglDepthbuffer,T,!1);else{const q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=m.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(T,m,I){const q=n.get(T);m!==void 0&&de(q.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&we(T)}function it(T){const m=T.texture,I=n.get(T),q=n.get(m);T.addEventListener("dispose",A);const j=T.textures,$=T.isWebGLCubeRenderTarget===!0,ve=j.length>1;if(ve||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=m.version,o.memory.textures++),$){I.__webglFramebuffer=[];for(let re=0;re<6;re++)if(m.mipmaps&&m.mipmaps.length>0){I.__webglFramebuffer[re]=[];for(let ue=0;ue<m.mipmaps.length;ue++)I.__webglFramebuffer[re][ue]=i.createFramebuffer()}else I.__webglFramebuffer[re]=i.createFramebuffer()}else{if(m.mipmaps&&m.mipmaps.length>0){I.__webglFramebuffer=[];for(let re=0;re<m.mipmaps.length;re++)I.__webglFramebuffer[re]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ve)for(let re=0,ue=j.length;re<ue;re++){const We=n.get(j[re]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&He(T)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let re=0;re<j.length;re++){const ue=j[re];I.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[re]);const We=s.convert(ue.format,ue.colorSpace),J=s.convert(ue.type),he=M(ue.internalFormat,We,J,ue.colorSpace,T.isXRRenderTarget===!0),be=Be(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,he,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,I.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(I.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),ze(i.TEXTURE_CUBE_MAP,m);for(let re=0;re<6;re++)if(m.mipmaps&&m.mipmaps.length>0)for(let ue=0;ue<m.mipmaps.length;ue++)de(I.__webglFramebuffer[re][ue],T,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ue);else de(I.__webglFramebuffer[re],T,m,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);h(m)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let re=0,ue=j.length;re<ue;re++){const We=j[re],J=n.get(We);t.bindTexture(i.TEXTURE_2D,J.__webglTexture),ze(i.TEXTURE_2D,We),de(I.__webglFramebuffer,T,We,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),h(We)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(re=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,q.__webglTexture),ze(re,m),m.mipmaps&&m.mipmaps.length>0)for(let ue=0;ue<m.mipmaps.length;ue++)de(I.__webglFramebuffer[ue],T,m,i.COLOR_ATTACHMENT0,re,ue);else de(I.__webglFramebuffer,T,m,i.COLOR_ATTACHMENT0,re,0);h(m)&&f(re),t.unbindTexture()}T.depthBuffer&&we(T)}function Ve(T){const m=T.textures;for(let I=0,q=m.length;I<q;I++){const j=m[I];if(h(j)){const $=C(T),ve=n.get(j).__webglTexture;t.bindTexture($,ve),f($),t.unbindTexture()}}}const ot=[],y=[];function At(T){if(T.samples>0){if(He(T)===!1){const m=T.textures,I=T.width,q=T.height;let j=i.COLOR_BUFFER_BIT;const $=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(T),re=m.length>1;if(re)for(let ue=0;ue<m.length;ue++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let ue=0;ue<m.length;ue++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ue]);const We=n.get(m[ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,I,q,0,0,I,q,j,i.NEAREST),l===!0&&(ot.length=0,y.length=0,ot.push(i.COLOR_ATTACHMENT0+ue),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ot.push($),y.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let ue=0;ue<m.length;ue++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ve.__webglColorRenderbuffer[ue]);const We=n.get(m[ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const m=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[m])}}}function Be(T){return Math.min(a.maxSamples,T.samples)}function He(T){const m=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&m.__useRenderToTexture!==!1}function Se(T){const m=o.render.frame;d.get(T)!==m&&(d.set(T,m),T.update())}function Qe(T,m){const I=T.colorSpace,q=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==On&&I!==an&&(ct.getTransfer(I)===et?(q!==Nt||j!==jt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",I)),m}function _e(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=X,this.setTexture2D=Z,this.setTexture2DArray=O,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=Oe,this.setupRenderTarget=it,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=de,this.useMultisampledRTT=He}function Af(i,e){function t(n,a=an){let s;const o=ct.getTransfer(a);if(n===jt)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qs)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Js)return i.BYTE;if(n===eo)return i.SHORT;if(n===In)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===qt)return i.FLOAT;if(n===Nn)return i.HALF_FLOAT;if(n===to)return i.ALPHA;if(n===no)return i.RGB;if(n===Nt)return i.RGBA;if(n===io)return i.LUMINANCE;if(n===ao)return i.LUMINANCE_ALPHA;if(n===gi)return i.DEPTH_COMPONENT;if(n===Ln)return i.DEPTH_STENCIL;if(n===so)return i.RED;if(n===$a)return i.RED_INTEGER;if(n===oo)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===Vn||n===Wn||n===$n||n===Xn)if(o===et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Vn)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$n)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xn)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Vn)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wn)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$n)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xn)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ci||n===Ri||n===wi||n===Pi)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ci)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ri)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wi)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pi)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Di||n===Li||n===Ui)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Di||n===Li)return o===et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ui)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ii||n===Fi||n===Ni||n===Oi||n===Bi||n===Hi||n===Gi||n===ki||n===zi||n===Vi||n===Wi||n===$i||n===Xi||n===Yi)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ii)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ni)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ki)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$i)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yi)return o===et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yn||n===qi||n===Ki)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Yn)return o===et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qi)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ki)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ro||n===ji||n===Zi||n===Qi)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yn)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ji)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zi)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qi)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Tn?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const yf={type:"move"};class ni{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new St,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new St,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new xe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new xe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new St,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new xe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new xe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,s=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const h=t.getJointPose(x,n),f=this._getHandJoint(c,x);h!==null&&(f.matrix.fromArray(h.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=h.radius),f.visible=h!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=d.position.distanceTo(u.position),_=.02,b=.005;c.inputState.pinching&&p>_+b?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=_-b&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(r.matrix.fromArray(a.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,a.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(a.linearVelocity)):r.hasLinearVelocity=!1,a.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(a.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(yf)))}return r!==null&&(r.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new St;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Cf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rf=`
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

}`;class wf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const a=new Va,s=e.properties.get(a);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zt({vertexShader:Cf,fragmentShader:Rf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pf extends vs{constructor(e,t){super();const n=this;let a=null,s=1,o=null,r="local-floor",l=1,c=null,d=null,u=null,p=null,_=null,b=null;const x=new wf,h=t.getContextAttributes();let f=null,C=null;const M=[],E=[],B=new Tt;let L=null;const A=new mn;A.viewport=new xt;const H=new mn;H.viewport=new xt;const S=[A,H],v=new _s;let P=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ee=M[G];return ee===void 0&&(ee=new ni,M[G]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(G){let ee=M[G];return ee===void 0&&(ee=new ni,M[G]=ee),ee.getGripSpace()},this.getHand=function(G){let ee=M[G];return ee===void 0&&(ee=new ni,M[G]=ee),ee.getHandSpace()};function z(G){const ee=E.indexOf(G.inputSource);if(ee===-1)return;const de=M[ee];de!==void 0&&(de.update(G.inputSource,G.frame,c||o),de.dispatchEvent({type:G.type,data:G.inputSource}))}function Y(){a.removeEventListener("select",z),a.removeEventListener("selectstart",z),a.removeEventListener("selectend",z),a.removeEventListener("squeeze",z),a.removeEventListener("squeezestart",z),a.removeEventListener("squeezeend",z),a.removeEventListener("end",Y),a.removeEventListener("inputsourceschange",Z);for(let G=0;G<M.length;G++){const ee=E[G];ee!==null&&(E[G]=null,M[G].disconnect(ee))}P=null,X=null,x.reset(),e.setRenderTarget(f),_=null,p=null,u=null,a=null,C=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return p!==null?p:_},this.getBinding=function(){return u},this.getFrame=function(){return b},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(f=e.getRenderTarget(),a.addEventListener("select",z),a.addEventListener("selectstart",z),a.addEventListener("selectend",z),a.addEventListener("squeeze",z),a.addEventListener("squeezestart",z),a.addEventListener("squeezeend",z),a.addEventListener("end",Y),a.addEventListener("inputsourceschange",Z),h.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(B),a.enabledFeatures!==void 0&&a.enabledFeatures.includes("layers")){let de=null,ae=null,ye=null;h.depth&&(ye=h.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=h.stencil?Ln:gi,ae=h.stencil?Tn:Mn);const we={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};u=new XRWebGLBinding(a,t),p=u.createProjectionLayer(we),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),C=new ln(p.textureWidth,p.textureHeight,{format:Nt,type:jt,depthTexture:new Ba(p.textureWidth,p.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}else{const de={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};_=new XRWebGLLayer(a,t,de),a.updateRenderState({baseLayer:_}),e.setPixelRatio(1),e.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new ln(_.framebufferWidth,_.framebufferHeight,{format:Nt,type:jt,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await a.requestReferenceSpace(r),ne.setContext(a),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function Z(G){for(let ee=0;ee<G.removed.length;ee++){const de=G.removed[ee],ae=E.indexOf(de);ae>=0&&(E[ae]=null,M[ae].disconnect(de))}for(let ee=0;ee<G.added.length;ee++){const de=G.added[ee];let ae=E.indexOf(de);if(ae===-1){for(let we=0;we<M.length;we++)if(we>=E.length){E.push(de),ae=we;break}else if(E[we]===null){E[we]=de,ae=we;break}if(ae===-1)break}const ye=M[ae];ye&&ye.connect(de)}}const O=new xe,te=new xe;function V(G,ee,de){O.setFromMatrixPosition(ee.matrixWorld),te.setFromMatrixPosition(de.matrixWorld);const ae=O.distanceTo(te),ye=ee.projectionMatrix.elements,we=de.projectionMatrix.elements,Oe=ye[14]/(ye[10]-1),it=ye[14]/(ye[10]+1),Ve=(ye[9]+1)/ye[5],ot=(ye[9]-1)/ye[5],y=(ye[8]-1)/ye[0],At=(we[8]+1)/we[0],Be=Oe*y,He=Oe*At,Se=ae/(-y+At),Qe=Se*-y;if(ee.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Qe),G.translateZ(Se),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ye[10]===-1)G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const _e=Oe+Se,T=it+Se,m=Be-Qe,I=He+(ae-Qe),q=Ve*it/T*_e,j=ot*it/T*_e;G.projectionMatrix.makePerspective(m,I,q,j,_e,T),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ge(G,ee){ee===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ee.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let ee=G.near,de=G.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(de=x.depthFar)),v.near=H.near=A.near=ee,v.far=H.far=A.far=de,(P!==v.near||X!==v.far)&&(a.updateRenderState({depthNear:v.near,depthFar:v.far}),P=v.near,X=v.far),A.layers.mask=G.layers.mask|2,H.layers.mask=G.layers.mask|4,v.layers.mask=A.layers.mask|H.layers.mask;const ae=G.parent,ye=v.cameras;ge(v,ae);for(let we=0;we<ye.length;we++)ge(ye[we],ae);ye.length===2?V(v,A,H):v.projectionMatrix.copy(A.projectionMatrix),Ee(G,v,ae)};function Ee(G,ee,de){de===null?G.matrix.copy(ee.matrixWorld):(G.matrix.copy(de.matrixWorld),G.matrix.invert(),G.matrix.multiply(ee.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ee.projectionMatrix),G.projectionMatrixInverse.copy(ee.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ss*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(p===null&&_===null))return l},this.setFoveation=function(G){l=G,p!==null&&(p.fixedFoveation=G),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let De=null;function ze(G,ee){if(d=ee.getViewerPose(c||o),b=ee,d!==null){const de=d.views;_!==null&&(e.setRenderTargetFramebuffer(C,_.framebuffer),e.setRenderTarget(C));let ae=!1;de.length!==v.cameras.length&&(v.cameras.length=0,ae=!0);for(let we=0;we<de.length;we++){const Oe=de[we];let it=null;if(_!==null)it=_.getViewport(Oe);else{const ot=u.getViewSubImage(p,Oe);it=ot.viewport,we===0&&(e.setRenderTargetTextures(C,ot.colorTexture,p.ignoreDepthValues?void 0:ot.depthStencilTexture),e.setRenderTarget(C))}let Ve=S[we];Ve===void 0&&(Ve=new mn,Ve.layers.enable(we),Ve.viewport=new xt,S[we]=Ve),Ve.matrix.fromArray(Oe.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Oe.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(it.x,it.y,it.width,it.height),we===0&&(v.matrix.copy(Ve.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ae===!0&&v.cameras.push(Ve)}const ye=a.enabledFeatures;if(ye&&ye.includes("depth-sensing")){const we=u.getDepthInformation(de[0]);we&&we.isValid&&we.texture&&x.init(e,we,a.renderState)}}for(let de=0;de<M.length;de++){const ae=E[de],ye=M[de];ae!==null&&ye!==void 0&&ye.update(ae,ee,c||o)}De&&De(G,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),b=null}const ne=new Qa;ne.setAnimationLoop(ze),this.setAnimationLoop=function(G){De=G},this.dispose=function(){}}}const Wt=new ja,Df=new rn;function Lf(i,e){function t(h,f){h.matrixAutoUpdate===!0&&h.updateMatrix(),f.value.copy(h.matrix)}function n(h,f){f.color.getRGB(h.fogColor.value,Ka(i)),f.isFog?(h.fogNear.value=f.near,h.fogFar.value=f.far):f.isFogExp2&&(h.fogDensity.value=f.density)}function a(h,f,C,M,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(h,f):f.isMeshToonMaterial?(s(h,f),u(h,f)):f.isMeshPhongMaterial?(s(h,f),d(h,f)):f.isMeshStandardMaterial?(s(h,f),p(h,f),f.isMeshPhysicalMaterial&&_(h,f,E)):f.isMeshMatcapMaterial?(s(h,f),b(h,f)):f.isMeshDepthMaterial?s(h,f):f.isMeshDistanceMaterial?(s(h,f),x(h,f)):f.isMeshNormalMaterial?s(h,f):f.isLineBasicMaterial?(o(h,f),f.isLineDashedMaterial&&r(h,f)):f.isPointsMaterial?l(h,f,C,M):f.isSpriteMaterial?c(h,f):f.isShadowMaterial?(h.color.value.copy(f.color),h.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(h,f){h.opacity.value=f.opacity,f.color&&h.diffuse.value.copy(f.color),f.emissive&&h.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(h.map.value=f.map,t(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.bumpMap&&(h.bumpMap.value=f.bumpMap,t(f.bumpMap,h.bumpMapTransform),h.bumpScale.value=f.bumpScale,f.side===Rt&&(h.bumpScale.value*=-1)),f.normalMap&&(h.normalMap.value=f.normalMap,t(f.normalMap,h.normalMapTransform),h.normalScale.value.copy(f.normalScale),f.side===Rt&&h.normalScale.value.negate()),f.displacementMap&&(h.displacementMap.value=f.displacementMap,t(f.displacementMap,h.displacementMapTransform),h.displacementScale.value=f.displacementScale,h.displacementBias.value=f.displacementBias),f.emissiveMap&&(h.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,h.emissiveMapTransform)),f.specularMap&&(h.specularMap.value=f.specularMap,t(f.specularMap,h.specularMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest);const C=e.get(f),M=C.envMap,E=C.envMapRotation;M&&(h.envMap.value=M,Wt.copy(E),Wt.x*=-1,Wt.y*=-1,Wt.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wt.y*=-1,Wt.z*=-1),h.envMapRotation.value.setFromMatrix4(Df.makeRotationFromEuler(Wt)),h.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.reflectivity.value=f.reflectivity,h.ior.value=f.ior,h.refractionRatio.value=f.refractionRatio),f.lightMap&&(h.lightMap.value=f.lightMap,h.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,h.lightMapTransform)),f.aoMap&&(h.aoMap.value=f.aoMap,h.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,h.aoMapTransform))}function o(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,f.map&&(h.map.value=f.map,t(f.map,h.mapTransform))}function r(h,f){h.dashSize.value=f.dashSize,h.totalSize.value=f.dashSize+f.gapSize,h.scale.value=f.scale}function l(h,f,C,M){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.size.value=f.size*C,h.scale.value=M*.5,f.map&&(h.map.value=f.map,t(f.map,h.uvTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function c(h,f){h.diffuse.value.copy(f.color),h.opacity.value=f.opacity,h.rotation.value=f.rotation,f.map&&(h.map.value=f.map,t(f.map,h.mapTransform)),f.alphaMap&&(h.alphaMap.value=f.alphaMap,t(f.alphaMap,h.alphaMapTransform)),f.alphaTest>0&&(h.alphaTest.value=f.alphaTest)}function d(h,f){h.specular.value.copy(f.specular),h.shininess.value=Math.max(f.shininess,1e-4)}function u(h,f){f.gradientMap&&(h.gradientMap.value=f.gradientMap)}function p(h,f){h.metalness.value=f.metalness,f.metalnessMap&&(h.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,h.metalnessMapTransform)),h.roughness.value=f.roughness,f.roughnessMap&&(h.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,h.roughnessMapTransform)),f.envMap&&(h.envMapIntensity.value=f.envMapIntensity)}function _(h,f,C){h.ior.value=f.ior,f.sheen>0&&(h.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),h.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(h.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,h.sheenColorMapTransform)),f.sheenRoughnessMap&&(h.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,h.sheenRoughnessMapTransform))),f.clearcoat>0&&(h.clearcoat.value=f.clearcoat,h.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(h.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,h.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(h.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Rt&&h.clearcoatNormalScale.value.negate())),f.dispersion>0&&(h.dispersion.value=f.dispersion),f.iridescence>0&&(h.iridescence.value=f.iridescence,h.iridescenceIOR.value=f.iridescenceIOR,h.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(h.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,h.iridescenceMapTransform)),f.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),f.transmission>0&&(h.transmission.value=f.transmission,h.transmissionSamplerMap.value=C.texture,h.transmissionSamplerSize.value.set(C.width,C.height),f.transmissionMap&&(h.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,h.transmissionMapTransform)),h.thickness.value=f.thickness,f.thicknessMap&&(h.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=f.attenuationDistance,h.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(h.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(h.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=f.specularIntensity,h.specularColor.value.copy(f.specularColor),f.specularColorMap&&(h.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,h.specularColorMapTransform)),f.specularIntensityMap&&(h.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,h.specularIntensityMapTransform))}function b(h,f){f.matcap&&(h.matcap.value=f.matcap)}function x(h,f){const C=e.get(f).light;h.referencePosition.value.setFromMatrixPosition(C.matrixWorld),h.nearDistance.value=C.shadow.camera.near,h.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Uf(i,e,t,n){let a={},s={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,M){const E=M.program;n.uniformBlockBinding(C,E)}function c(C,M){let E=a[C.id];E===void 0&&(b(C),E=d(C),a[C.id]=E,C.addEventListener("dispose",h));const B=M.program;n.updateUBOMapping(C,B);const L=e.render.frame;s[C.id]!==L&&(p(C),s[C.id]=L)}function d(C){const M=u();C.__bindingPointIndex=M;const E=i.createBuffer(),B=C.__size,L=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,B,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,E),E}function u(){for(let C=0;C<r;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(C){const M=a[C.id],E=C.uniforms,B=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let L=0,A=E.length;L<A;L++){const H=Array.isArray(E[L])?E[L]:[E[L]];for(let S=0,v=H.length;S<v;S++){const P=H[S];if(_(P,L,S,B)===!0){const X=P.__offset,z=Array.isArray(P.value)?P.value:[P.value];let Y=0;for(let Z=0;Z<z.length;Z++){const O=z[Z],te=x(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,X+Y,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,Y),Y+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,X,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function _(C,M,E,B){const L=C.value,A=M+"_"+E;if(B[A]===void 0)return typeof L=="number"||typeof L=="boolean"?B[A]=L:B[A]=L.clone(),!0;{const H=B[A];if(typeof L=="number"||typeof L=="boolean"){if(H!==L)return B[A]=L,!0}else if(H.equals(L)===!1)return H.copy(L),!0}return!1}function b(C){const M=C.uniforms;let E=0;const B=16;for(let A=0,H=M.length;A<H;A++){const S=Array.isArray(M[A])?M[A]:[M[A]];for(let v=0,P=S.length;v<P;v++){const X=S[v],z=Array.isArray(X.value)?X.value:[X.value];for(let Y=0,Z=z.length;Y<Z;Y++){const O=z[Y],te=x(O),V=E%B,ge=V%te.boundary,Ee=V+ge;E+=ge,Ee!==0&&B-Ee<te.storage&&(E+=B-Ee),X.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=E,E+=te.storage}}}const L=E%B;return L>0&&(E+=B-L),C.__size=E,C.__cache={},this}function x(C){const M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function h(C){const M=C.target;M.removeEventListener("dispose",h);const E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(a[M.id]),delete a[M.id],delete s[M.id]}function f(){for(const C in a)i.deleteBuffer(a[C]);o=[],a={},s={}}return{bind:l,update:c,dispose:f}}class If{constructor(e={}){const{canvas:t=fs(),context:n=null,depth:a=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const b=new Uint32Array(4),x=new Int32Array(4);let h=null,f=null;const C=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=si,this.toneMapping=Ht,this.toneMappingExposure=1;const E=this;let B=!1,L=0,A=0,H=null,S=-1,v=null;const P=new xt,X=new xt;let z=null;const Y=new Ne(0);let Z=0,O=t.width,te=t.height,V=1,ge=null,Ee=null;const De=new xt(0,0,O,te),ze=new xt(0,0,O,te);let ne=!1;const G=new Oa;let ee=!1,de=!1;this.transmissionResolutionScale=1;const ae=new rn,ye=new rn,we=new xe,Oe=new xt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function ot(){return H===null?V:1}let y=n;function At(g,w){return t.getContext(g,w)}try{const g={alpha:!0,depth:a,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${us}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),y===null){const w="webgl2";if(y=At(w,g),y===null)throw At(w)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(g){throw console.error("THREE.WebGLRenderer: "+g.message),g}let Be,He,Se,Qe,_e,T,m,I,q,j,$,ve,re,ue,We,J,he,be,Ce,pe,Ge,Ie,Ze,R;function se(){Be=new zc(y),Be.init(),Ie=new Af(y,Be),He=new Nc(y,Be,e,Ie),Se=new xf(y,Be),He.reverseDepthBuffer&&p&&Se.buffers.depth.setReversed(!0),Qe=new $c(y),_e=new df,T=new bf(y,Be,Se,_e,He,Ie,Qe),m=new Bc(E),I=new kc(E),q=new Qo(y),Ze=new Ic(y,q),j=new Vc(y,q,Qe,Ze),$=new Yc(y,j,q,Qe),Ce=new Xc(y,He,T),J=new Oc(_e),ve=new cf(E,m,I,Be,He,Ze,J),re=new Lf(E,_e),ue=new uf,We=new _f(Be),be=new Uc(E,m,I,Se,$,_,l),he=new Mf(E,$,He),R=new Uf(y,Qe,He,Se),pe=new Fc(y,Be,Qe),Ge=new Wc(y,Be,Qe),Qe.programs=ve.programs,E.capabilities=He,E.extensions=Be,E.properties=_e,E.renderLists=ue,E.shadowMap=he,E.state=Se,E.info=Qe}se();const k=new Pf(E,y);this.xr=k,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){const g=Be.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){const g=Be.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(g){g!==void 0&&(V=g,this.setSize(O,te,!1))},this.getSize=function(g){return g.set(O,te)},this.setSize=function(g,w,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=g,te=w,t.width=Math.floor(g*V),t.height=Math.floor(w*V),F===!0&&(t.style.width=g+"px",t.style.height=w+"px"),this.setViewport(0,0,g,w)},this.getDrawingBufferSize=function(g){return g.set(O*V,te*V).floor()},this.setDrawingBufferSize=function(g,w,F){O=g,te=w,V=F,t.width=Math.floor(g*F),t.height=Math.floor(w*F),this.setViewport(0,0,g,w)},this.getCurrentViewport=function(g){return g.copy(P)},this.getViewport=function(g){return g.copy(De)},this.setViewport=function(g,w,F,N){g.isVector4?De.set(g.x,g.y,g.z,g.w):De.set(g,w,F,N),Se.viewport(P.copy(De).multiplyScalar(V).round())},this.getScissor=function(g){return g.copy(ze)},this.setScissor=function(g,w,F,N){g.isVector4?ze.set(g.x,g.y,g.z,g.w):ze.set(g,w,F,N),Se.scissor(X.copy(ze).multiplyScalar(V).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(g){Se.setScissorTest(ne=g)},this.setOpaqueSort=function(g){ge=g},this.setTransparentSort=function(g){Ee=g},this.getClearColor=function(g){return g.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(g=!0,w=!0,F=!0){let N=0;if(g){let D=!1;if(H!==null){const Q=H.texture.format;D=Q===Ya||Q===Xa||Q===$a}if(D){const Q=H.texture.type,oe=Q===jt||Q===Mn||Q===In||Q===Tn||Q===ka||Q===za,fe=be.getClearColor(),me=be.getClearAlpha(),Re=fe.r,Pe=fe.g,Te=fe.b;oe?(b[0]=Re,b[1]=Pe,b[2]=Te,b[3]=me,y.clearBufferuiv(y.COLOR,0,b)):(x[0]=Re,x[1]=Pe,x[2]=Te,x[3]=me,y.clearBufferiv(y.COLOR,0,x))}else N|=y.COLOR_BUFFER_BIT}w&&(N|=y.DEPTH_BUFFER_BIT),F&&(N|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),y.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),be.dispose(),ue.dispose(),We.dispose(),_e.dispose(),m.dispose(),I.dispose(),$.dispose(),Ze.dispose(),R.dispose(),ve.dispose(),k.dispose(),k.removeEventListener("sessionstart",Ti),k.removeEventListener("sessionend",Mi),Gt.stop()};function K(g){g.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const g=Qe.autoReset,w=he.enabled,F=he.autoUpdate,N=he.needsUpdate,D=he.type;se(),Qe.autoReset=g,he.enabled=w,he.autoUpdate=F,he.needsUpdate=N,he.type=D}function le(g){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function Le(g){const w=g.target;w.removeEventListener("dispose",Le),at(w)}function at(g){mt(g),_e.remove(g)}function mt(g){const w=_e.get(g).programs;w!==void 0&&(w.forEach(function(F){ve.releaseProgram(F)}),g.isShaderMaterial&&ve.releaseShaderCache(g))}this.renderBufferDirect=function(g,w,F,N,D,Q){w===null&&(w=it);const oe=D.isMesh&&D.matrixWorld.determinant()<0,fe=is(g,w,F,N,D);Se.setMaterial(N,oe);let me=F.index,Re=1;if(N.wireframe===!0){if(me=j.getWireframeAttribute(F),me===void 0)return;Re=2}const Pe=F.drawRange,Te=F.attributes.position;let $e=Pe.start*Re,qe=(Pe.start+Pe.count)*Re;Q!==null&&($e=Math.max($e,Q.start*Re),qe=Math.min(qe,(Q.start+Q.count)*Re)),me!==null?($e=Math.max($e,0),qe=Math.min(qe,me.count)):Te!=null&&($e=Math.max($e,0),qe=Math.min(qe,Te.count));const rt=qe-$e;if(rt<0||rt===1/0)return;Ze.setup(D,N,fe,F,me);let st,Xe=pe;if(me!==null&&(st=q.get(me),Xe=Ge,Xe.setIndex(st)),D.isMesh)N.wireframe===!0?(Se.setLineWidth(N.wireframeLinewidth*ot()),Xe.setMode(y.LINES)):Xe.setMode(y.TRIANGLES);else if(D.isLine){let Me=N.linewidth;Me===void 0&&(Me=1),Se.setLineWidth(Me*ot()),D.isLineSegments?Xe.setMode(y.LINES):D.isLineLoop?Xe.setMode(y.LINE_LOOP):Xe.setMode(y.LINE_STRIP)}else D.isPoints?Xe.setMode(y.POINTS):D.isSprite&&Xe.setMode(y.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)Xe.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))Xe.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{const Me=D._multiDrawStarts,pt=D._multiDrawCounts,Ke=D._multiDrawCount,Pt=me?q.get(me).bytesPerElement:1,Qt=_e.get(N).currentProgram.getUniforms();for(let bt=0;bt<Ke;bt++)Qt.setValue(y,"_gl_DrawID",bt),Xe.render(Me[bt]/Pt,pt[bt])}else if(D.isInstancedMesh)Xe.renderInstances($e,rt,D.count);else if(F.isInstancedBufferGeometry){const Me=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,pt=Math.min(F.instanceCount,Me);Xe.renderInstances($e,rt,pt)}else Xe.render($e,rt)};function je(g,w,F){g.transparent===!0&&g.side===dt&&g.forceSinglePass===!1?(g.side=Rt,g.needsUpdate=!0,bn(g,w,F),g.side=Sn,g.needsUpdate=!0,bn(g,w,F),g.side=dt):bn(g,w,F)}this.compile=function(g,w,F=null){F===null&&(F=g),f=We.get(F),f.init(w),M.push(f),F.traverseVisible(function(D){D.isLight&&D.layers.test(w.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),g!==F&&g.traverseVisible(function(D){D.isLight&&D.layers.test(w.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();const N=new Set;return g.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;const Q=D.material;if(Q)if(Array.isArray(Q))for(let oe=0;oe<Q.length;oe++){const fe=Q[oe];je(fe,F,D),N.add(fe)}else je(Q,F,D),N.add(Q)}),M.pop(),f=null,N},this.compileAsync=function(g,w,F=null){const N=this.compile(g,w,F);return new Promise(D=>{function Q(){if(N.forEach(function(oe){_e.get(oe).currentProgram.isReady()&&N.delete(oe)}),N.size===0){D(g);return}setTimeout(Q,10)}Be.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let wt=null;function Ut(g){wt&&wt(g)}function Ti(){Gt.stop()}function Mi(){Gt.start()}const Gt=new Qa;Gt.setAnimationLoop(Ut),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(g){wt=g,k.setAnimationLoop(g),g===null?Gt.stop():Gt.start()},k.addEventListener("sessionstart",Ti),k.addEventListener("sessionend",Mi),this.render=function(g,w){if(w!==void 0&&w.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),w.parent===null&&w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(w),w=k.getCamera()),g.isScene===!0&&g.onBeforeRender(E,g,w,H),f=We.get(g,M.length),f.init(w),M.push(f),ye.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),G.setFromProjectionMatrix(ye),de=this.localClippingEnabled,ee=J.init(this.clippingPlanes,de),h=ue.get(g,C.length),h.init(),C.push(h),k.enabled===!0&&k.isPresenting===!0){const Q=E.xr.getDepthSensingMesh();Q!==null&&Gn(Q,w,-1/0,E.sortObjects)}Gn(g,w,0,E.sortObjects),h.finish(),E.sortObjects===!0&&h.sort(ge,Ee),Ve=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ve&&be.addToRenderList(h,g),this.info.render.frame++,ee===!0&&J.beginShadows();const F=f.state.shadowsArray;he.render(F,g,w),ee===!0&&J.endShadows(),this.info.autoReset===!0&&this.info.reset();const N=h.opaque,D=h.transmissive;if(f.setupLights(),w.isArrayCamera){const Q=w.cameras;if(D.length>0)for(let oe=0,fe=Q.length;oe<fe;oe++){const me=Q[oe];xi(N,D,g,me)}Ve&&be.render(g);for(let oe=0,fe=Q.length;oe<fe;oe++){const me=Q[oe];Ei(h,g,me,me.viewport)}}else D.length>0&&xi(N,D,g,w),Ve&&be.render(g),Ei(h,g,w);H!==null&&A===0&&(T.updateMultisampleRenderTarget(H),T.updateRenderTargetMipmap(H)),g.isScene===!0&&g.onAfterRender(E,g,w),Ze.resetDefaultState(),S=-1,v=null,M.pop(),M.length>0?(f=M[M.length-1],ee===!0&&J.setGlobalState(E.clippingPlanes,f.state.camera)):f=null,C.pop(),C.length>0?h=C[C.length-1]:h=null};function Gn(g,w,F,N){if(g.visible===!1)return;if(g.layers.test(w.layers)){if(g.isGroup)F=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(w);else if(g.isLight)f.pushLight(g),g.castShadow&&f.pushShadow(g);else if(g.isSprite){if(!g.frustumCulled||G.intersectsSprite(g)){N&&Oe.setFromMatrixPosition(g.matrixWorld).applyMatrix4(ye);const oe=$.update(g),fe=g.material;fe.visible&&h.push(g,oe,fe,F,Oe.z,null)}}else if((g.isMesh||g.isLine||g.isPoints)&&(!g.frustumCulled||G.intersectsObject(g))){const oe=$.update(g),fe=g.material;if(N&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),Oe.copy(g.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),Oe.copy(oe.boundingSphere.center)),Oe.applyMatrix4(g.matrixWorld).applyMatrix4(ye)),Array.isArray(fe)){const me=oe.groups;for(let Re=0,Pe=me.length;Re<Pe;Re++){const Te=me[Re],$e=fe[Te.materialIndex];$e&&$e.visible&&h.push(g,oe,$e,F,Oe.z,Te)}}else fe.visible&&h.push(g,oe,fe,F,Oe.z,null)}}const Q=g.children;for(let oe=0,fe=Q.length;oe<fe;oe++)Gn(Q[oe],w,F,N)}function Ei(g,w,F,N){const D=g.opaque,Q=g.transmissive,oe=g.transparent;f.setupLightsView(F),ee===!0&&J.setGlobalState(E.clippingPlanes,F),N&&Se.viewport(P.copy(N)),D.length>0&&xn(D,w,F),Q.length>0&&xn(Q,w,F),oe.length>0&&xn(oe,w,F),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function xi(g,w,F,N){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[N.id]===void 0&&(f.state.transmissionRenderTarget[N.id]=new ln(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?Nn:jt,minFilter:hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ct.workingColorSpace}));const Q=f.state.transmissionRenderTarget[N.id],oe=N.viewport||P;Q.setSize(oe.z*E.transmissionResolutionScale,oe.w*E.transmissionResolutionScale);const fe=E.getRenderTarget();E.setRenderTarget(Q),E.getClearColor(Y),Z=E.getClearAlpha(),Z<1&&E.setClearColor(16777215,.5),E.clear(),Ve&&be.render(F);const me=E.toneMapping;E.toneMapping=Ht;const Re=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),f.setupLightsView(N),ee===!0&&J.setGlobalState(E.clippingPlanes,N),xn(g,F,N),T.updateMultisampleRenderTarget(Q),T.updateRenderTargetMipmap(Q),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Te=0,$e=w.length;Te<$e;Te++){const qe=w[Te],rt=qe.object,st=qe.geometry,Xe=qe.material,Me=qe.group;if(Xe.side===dt&&rt.layers.test(N.layers)){const pt=Xe.side;Xe.side=Rt,Xe.needsUpdate=!0,bi(rt,F,N,st,Xe,Me),Xe.side=pt,Xe.needsUpdate=!0,Pe=!0}}Pe===!0&&(T.updateMultisampleRenderTarget(Q),T.updateRenderTargetMipmap(Q))}E.setRenderTarget(fe),E.setClearColor(Y,Z),Re!==void 0&&(N.viewport=Re),E.toneMapping=me}function xn(g,w,F){const N=w.isScene===!0?w.overrideMaterial:null;for(let D=0,Q=g.length;D<Q;D++){const oe=g[D],fe=oe.object,me=oe.geometry,Re=N===null?oe.material:N,Pe=oe.group;fe.layers.test(F.layers)&&bi(fe,w,F,me,Re,Pe)}}function bi(g,w,F,N,D,Q){g.onBeforeRender(E,w,F,N,D,Q),g.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),D.onBeforeRender(E,w,F,N,g,Q),D.transparent===!0&&D.side===dt&&D.forceSinglePass===!1?(D.side=Rt,D.needsUpdate=!0,E.renderBufferDirect(F,w,N,D,g,Q),D.side=Sn,D.needsUpdate=!0,E.renderBufferDirect(F,w,N,D,g,Q),D.side=dt):E.renderBufferDirect(F,w,N,D,g,Q),g.onAfterRender(E,w,F,N,D,Q)}function bn(g,w,F){w.isScene!==!0&&(w=it);const N=_e.get(g),D=f.state.lights,Q=f.state.shadowsArray,oe=D.state.version,fe=ve.getParameters(g,D.state,Q,w,F),me=ve.getProgramCacheKey(fe);let Re=N.programs;N.environment=g.isMeshStandardMaterial?w.environment:null,N.fog=w.fog,N.envMap=(g.isMeshStandardMaterial?I:m).get(g.envMap||N.environment),N.envMapRotation=N.environment!==null&&g.envMap===null?w.environmentRotation:g.envMapRotation,Re===void 0&&(g.addEventListener("dispose",Le),Re=new Map,N.programs=Re);let Pe=Re.get(me);if(Pe!==void 0){if(N.currentProgram===Pe&&N.lightsStateVersion===oe)return yi(g,fe),Pe}else fe.uniforms=ve.getUniforms(g),g.onBeforeCompile(fe,E),Pe=ve.acquireProgram(fe,me),Re.set(me,Pe),N.uniforms=fe.uniforms;const Te=N.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Te.clippingPlanes=J.uniform),yi(g,fe),N.needsLights=ss(g),N.lightsStateVersion=oe,N.needsLights&&(Te.ambientLightColor.value=D.state.ambient,Te.lightProbe.value=D.state.probe,Te.directionalLights.value=D.state.directional,Te.directionalLightShadows.value=D.state.directionalShadow,Te.spotLights.value=D.state.spot,Te.spotLightShadows.value=D.state.spotShadow,Te.rectAreaLights.value=D.state.rectArea,Te.ltc_1.value=D.state.rectAreaLTC1,Te.ltc_2.value=D.state.rectAreaLTC2,Te.pointLights.value=D.state.point,Te.pointLightShadows.value=D.state.pointShadow,Te.hemisphereLights.value=D.state.hemi,Te.directionalShadowMap.value=D.state.directionalShadowMap,Te.directionalShadowMatrix.value=D.state.directionalShadowMatrix,Te.spotShadowMap.value=D.state.spotShadowMap,Te.spotLightMatrix.value=D.state.spotLightMatrix,Te.spotLightMap.value=D.state.spotLightMap,Te.pointShadowMap.value=D.state.pointShadowMap,Te.pointShadowMatrix.value=D.state.pointShadowMatrix),N.currentProgram=Pe,N.uniformsList=null,Pe}function Ai(g){if(g.uniformsList===null){const w=g.currentProgram.getUniforms();g.uniformsList=Dn.seqWithValue(w.seq,g.uniforms)}return g.uniformsList}function yi(g,w){const F=_e.get(g);F.outputColorSpace=w.outputColorSpace,F.batching=w.batching,F.batchingColor=w.batchingColor,F.instancing=w.instancing,F.instancingColor=w.instancingColor,F.instancingMorph=w.instancingMorph,F.skinning=w.skinning,F.morphTargets=w.morphTargets,F.morphNormals=w.morphNormals,F.morphColors=w.morphColors,F.morphTargetsCount=w.morphTargetsCount,F.numClippingPlanes=w.numClippingPlanes,F.numIntersection=w.numClipIntersection,F.vertexAlphas=w.vertexAlphas,F.vertexTangents=w.vertexTangents,F.toneMapping=w.toneMapping}function is(g,w,F,N,D){w.isScene!==!0&&(w=it),T.resetTextureUnits();const Q=w.fog,oe=N.isMeshStandardMaterial?w.environment:null,fe=H===null?E.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:On,me=(N.isMeshStandardMaterial?I:m).get(N.envMap||oe),Re=N.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Pe=!!F.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Te=!!F.morphAttributes.position,$e=!!F.morphAttributes.normal,qe=!!F.morphAttributes.color;let rt=Ht;N.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(rt=E.toneMapping);const st=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Xe=st!==void 0?st.length:0,Me=_e.get(N),pt=f.state.lights;if(ee===!0&&(de===!0||g!==v)){const vt=g===v&&N.id===S;J.setState(N,g,vt)}let Ke=!1;N.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==pt.state.version||Me.outputColorSpace!==fe||D.isBatchedMesh&&Me.batching===!1||!D.isBatchedMesh&&Me.batching===!0||D.isBatchedMesh&&Me.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&Me.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&Me.instancing===!1||!D.isInstancedMesh&&Me.instancing===!0||D.isSkinnedMesh&&Me.skinning===!1||!D.isSkinnedMesh&&Me.skinning===!0||D.isInstancedMesh&&Me.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&Me.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&Me.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&Me.instancingMorph===!1&&D.morphTexture!==null||Me.envMap!==me||N.fog===!0&&Me.fog!==Q||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==J.numPlanes||Me.numIntersection!==J.numIntersection)||Me.vertexAlphas!==Re||Me.vertexTangents!==Pe||Me.morphTargets!==Te||Me.morphNormals!==$e||Me.morphColors!==qe||Me.toneMapping!==rt||Me.morphTargetsCount!==Xe)&&(Ke=!0):(Ke=!0,Me.__version=N.version);let Pt=Me.currentProgram;Ke===!0&&(Pt=bn(N,w,D));let Qt=!1,bt=!1,fn=!1;const tt=Pt.getUniforms(),yt=Me.uniforms;if(Se.useProgram(Pt.program)&&(Qt=!0,bt=!0,fn=!0),N.id!==S&&(S=N.id,bt=!0),Qt||v!==g){Se.buffers.depth.getReversed()?(ae.copy(g.projectionMatrix),hs(ae),ps(ae),tt.setValue(y,"projectionMatrix",ae)):tt.setValue(y,"projectionMatrix",g.projectionMatrix),tt.setValue(y,"viewMatrix",g.matrixWorldInverse);const Mt=tt.map.cameraPosition;Mt!==void 0&&Mt.setValue(y,we.setFromMatrixPosition(g.matrixWorld)),He.logarithmicDepthBuffer&&tt.setValue(y,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&tt.setValue(y,"isOrthographic",g.isOrthographicCamera===!0),v!==g&&(v=g,bt=!0,fn=!0)}if(D.isSkinnedMesh){tt.setOptional(y,D,"bindMatrix"),tt.setOptional(y,D,"bindMatrixInverse");const vt=D.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),tt.setValue(y,"boneTexture",vt.boneTexture,T))}D.isBatchedMesh&&(tt.setOptional(y,D,"batchingTexture"),tt.setValue(y,"batchingTexture",D._matricesTexture,T),tt.setOptional(y,D,"batchingIdTexture"),tt.setValue(y,"batchingIdTexture",D._indirectTexture,T),tt.setOptional(y,D,"batchingColorTexture"),D._colorsTexture!==null&&tt.setValue(y,"batchingColorTexture",D._colorsTexture,T));const Ct=F.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&Ce.update(D,F,Pt),(bt||Me.receiveShadow!==D.receiveShadow)&&(Me.receiveShadow=D.receiveShadow,tt.setValue(y,"receiveShadow",D.receiveShadow)),N.isMeshGouraudMaterial&&N.envMap!==null&&(yt.envMap.value=me,yt.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),N.isMeshStandardMaterial&&N.envMap===null&&w.environment!==null&&(yt.envMapIntensity.value=w.environmentIntensity),bt&&(tt.setValue(y,"toneMappingExposure",E.toneMappingExposure),Me.needsLights&&as(yt,fn),Q&&N.fog===!0&&re.refreshFogUniforms(yt,Q),re.refreshMaterialUniforms(yt,N,V,te,f.state.transmissionRenderTarget[g.id]),Dn.upload(y,Ai(Me),yt,T)),N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(Dn.upload(y,Ai(Me),yt,T),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&tt.setValue(y,"center",D.center),tt.setValue(y,"modelViewMatrix",D.modelViewMatrix),tt.setValue(y,"normalMatrix",D.normalMatrix),tt.setValue(y,"modelMatrix",D.matrixWorld),N.isShaderMaterial||N.isRawShaderMaterial){const vt=N.uniformsGroups;for(let Mt=0,kn=vt.length;Mt<kn;Mt++){const kt=vt[Mt];R.update(kt,Pt),R.bind(kt,Pt)}}return Pt}function as(g,w){g.ambientLightColor.needsUpdate=w,g.lightProbe.needsUpdate=w,g.directionalLights.needsUpdate=w,g.directionalLightShadows.needsUpdate=w,g.pointLights.needsUpdate=w,g.pointLightShadows.needsUpdate=w,g.spotLights.needsUpdate=w,g.spotLightShadows.needsUpdate=w,g.rectAreaLights.needsUpdate=w,g.hemisphereLights.needsUpdate=w}function ss(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(g,w,F){_e.get(g.texture).__webglTexture=w,_e.get(g.depthTexture).__webglTexture=F;const N=_e.get(g);N.__hasExternalTextures=!0,N.__autoAllocateDepthBuffer=F===void 0,N.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),N.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(g,w){const F=_e.get(g);F.__webglFramebuffer=w,F.__useDefaultFramebuffer=w===void 0};const os=y.createFramebuffer();this.setRenderTarget=function(g,w=0,F=0){H=g,L=w,A=F;let N=!0,D=null,Q=!1,oe=!1;if(g){const me=_e.get(g);if(me.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(y.FRAMEBUFFER,null),N=!1;else if(me.__webglFramebuffer===void 0)T.setupRenderTarget(g);else if(me.__hasExternalTextures)T.rebindTextures(g,_e.get(g.texture).__webglTexture,_e.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){const Te=g.depthTexture;if(me.__boundDepthTexture!==Te){if(Te!==null&&_e.has(Te)&&(g.width!==Te.image.width||g.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(g)}}const Re=g.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(oe=!0);const Pe=_e.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Pe[w])?D=Pe[w][F]:D=Pe[w],Q=!0):g.samples>0&&T.useMultisampledRTT(g)===!1?D=_e.get(g).__webglMultisampledFramebuffer:Array.isArray(Pe)?D=Pe[F]:D=Pe,P.copy(g.viewport),X.copy(g.scissor),z=g.scissorTest}else P.copy(De).multiplyScalar(V).floor(),X.copy(ze).multiplyScalar(V).floor(),z=ne;if(F!==0&&(D=os),Se.bindFramebuffer(y.FRAMEBUFFER,D)&&N&&Se.drawBuffers(g,D),Se.viewport(P),Se.scissor(X),Se.setScissorTest(z),Q){const me=_e.get(g.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+w,me.__webglTexture,F)}else if(oe){const me=_e.get(g.texture),Re=w;y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,me.__webglTexture,F,Re)}else if(g!==null&&F!==0){const me=_e.get(g.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,me.__webglTexture,F)}S=-1},this.readRenderTargetPixels=function(g,w,F,N,D,Q,oe){if(!(g&&g.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=_e.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&oe!==void 0&&(fe=fe[oe]),fe){Se.bindFramebuffer(y.FRAMEBUFFER,fe);try{const me=g.texture,Re=me.format,Pe=me.type;if(!He.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}w>=0&&w<=g.width-N&&F>=0&&F<=g.height-D&&y.readPixels(w,F,N,D,Ie.convert(Re),Ie.convert(Pe),Q)}finally{const me=H!==null?_e.get(H).__webglFramebuffer:null;Se.bindFramebuffer(y.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(g,w,F,N,D,Q,oe){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=_e.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&oe!==void 0&&(fe=fe[oe]),fe){const me=g.texture,Re=me.format,Pe=me.type;if(!He.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(w>=0&&w<=g.width-N&&F>=0&&F<=g.height-D){Se.bindFramebuffer(y.FRAMEBUFFER,fe);const Te=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Te),y.bufferData(y.PIXEL_PACK_BUFFER,Q.byteLength,y.STREAM_READ),y.readPixels(w,F,N,D,Ie.convert(Re),Ie.convert(Pe),0);const $e=H!==null?_e.get(H).__webglFramebuffer:null;Se.bindFramebuffer(y.FRAMEBUFFER,$e);const qe=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await ms(y,qe,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Te),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,Q),y.deleteBuffer(Te),y.deleteSync(qe),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(g,w=null,F=0){g.isTexture!==!0&&(nn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),w=arguments[0]||null,g=arguments[1]);const N=Math.pow(2,-F),D=Math.floor(g.image.width*N),Q=Math.floor(g.image.height*N),oe=w!==null?w.x:0,fe=w!==null?w.y:0;T.setTexture2D(g,0),y.copyTexSubImage2D(y.TEXTURE_2D,F,0,0,oe,fe,D,Q),Se.unbindTexture()};const rs=y.createFramebuffer(),ls=y.createFramebuffer();this.copyTextureToTexture=function(g,w,F=null,N=null,D=0,Q=null){g.isTexture!==!0&&(nn("WebGLRenderer: copyTextureToTexture function signature has changed."),N=arguments[0]||null,g=arguments[1],w=arguments[2],Q=arguments[3]||0,F=null),Q===null&&(D!==0?(nn("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=D,D=0):Q=0);let oe,fe,me,Re,Pe,Te,$e,qe,rt;const st=g.isCompressedTexture?g.mipmaps[Q]:g.image;if(F!==null)oe=F.max.x-F.min.x,fe=F.max.y-F.min.y,me=F.isBox3?F.max.z-F.min.z:1,Re=F.min.x,Pe=F.min.y,Te=F.isBox3?F.min.z:0;else{const Ct=Math.pow(2,-D);oe=Math.floor(st.width*Ct),fe=Math.floor(st.height*Ct),g.isDataArrayTexture?me=st.depth:g.isData3DTexture?me=Math.floor(st.depth*Ct):me=1,Re=0,Pe=0,Te=0}N!==null?($e=N.x,qe=N.y,rt=N.z):($e=0,qe=0,rt=0);const Xe=Ie.convert(w.format),Me=Ie.convert(w.type);let pt;w.isData3DTexture?(T.setTexture3D(w,0),pt=y.TEXTURE_3D):w.isDataArrayTexture||w.isCompressedArrayTexture?(T.setTexture2DArray(w,0),pt=y.TEXTURE_2D_ARRAY):(T.setTexture2D(w,0),pt=y.TEXTURE_2D),y.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,w.flipY),y.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),y.pixelStorei(y.UNPACK_ALIGNMENT,w.unpackAlignment);const Ke=y.getParameter(y.UNPACK_ROW_LENGTH),Pt=y.getParameter(y.UNPACK_IMAGE_HEIGHT),Qt=y.getParameter(y.UNPACK_SKIP_PIXELS),bt=y.getParameter(y.UNPACK_SKIP_ROWS),fn=y.getParameter(y.UNPACK_SKIP_IMAGES);y.pixelStorei(y.UNPACK_ROW_LENGTH,st.width),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,st.height),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Re),y.pixelStorei(y.UNPACK_SKIP_ROWS,Pe),y.pixelStorei(y.UNPACK_SKIP_IMAGES,Te);const tt=g.isDataArrayTexture||g.isData3DTexture,yt=w.isDataArrayTexture||w.isData3DTexture;if(g.isDepthTexture){const Ct=_e.get(g),vt=_e.get(w),Mt=_e.get(Ct.__renderTarget),kn=_e.get(vt.__renderTarget);Se.bindFramebuffer(y.READ_FRAMEBUFFER,Mt.__webglFramebuffer),Se.bindFramebuffer(y.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let kt=0;kt<me;kt++)tt&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,_e.get(g).__webglTexture,D,Te+kt),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,_e.get(w).__webglTexture,Q,rt+kt)),y.blitFramebuffer(Re,Pe,oe,fe,$e,qe,oe,fe,y.DEPTH_BUFFER_BIT,y.NEAREST);Se.bindFramebuffer(y.READ_FRAMEBUFFER,null),Se.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(D!==0||g.isRenderTargetTexture||_e.has(g)){const Ct=_e.get(g),vt=_e.get(w);Se.bindFramebuffer(y.READ_FRAMEBUFFER,rs),Se.bindFramebuffer(y.DRAW_FRAMEBUFFER,ls);for(let Mt=0;Mt<me;Mt++)tt?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Ct.__webglTexture,D,Te+Mt):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Ct.__webglTexture,D),yt?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,vt.__webglTexture,Q,rt+Mt):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,vt.__webglTexture,Q),D!==0?y.blitFramebuffer(Re,Pe,oe,fe,$e,qe,oe,fe,y.COLOR_BUFFER_BIT,y.NEAREST):yt?y.copyTexSubImage3D(pt,Q,$e,qe,rt+Mt,Re,Pe,oe,fe):y.copyTexSubImage2D(pt,Q,$e,qe,Re,Pe,oe,fe);Se.bindFramebuffer(y.READ_FRAMEBUFFER,null),Se.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else yt?g.isDataTexture||g.isData3DTexture?y.texSubImage3D(pt,Q,$e,qe,rt,oe,fe,me,Xe,Me,st.data):w.isCompressedArrayTexture?y.compressedTexSubImage3D(pt,Q,$e,qe,rt,oe,fe,me,Xe,st.data):y.texSubImage3D(pt,Q,$e,qe,rt,oe,fe,me,Xe,Me,st):g.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,Q,$e,qe,oe,fe,Xe,Me,st.data):g.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,Q,$e,qe,st.width,st.height,Xe,st.data):y.texSubImage2D(y.TEXTURE_2D,Q,$e,qe,oe,fe,Xe,Me,st);y.pixelStorei(y.UNPACK_ROW_LENGTH,Ke),y.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Pt),y.pixelStorei(y.UNPACK_SKIP_PIXELS,Qt),y.pixelStorei(y.UNPACK_SKIP_ROWS,bt),y.pixelStorei(y.UNPACK_SKIP_IMAGES,fn),Q===0&&w.generateMipmaps&&y.generateMipmap(pt),Se.unbindTexture()},this.copyTextureToTexture3D=function(g,w,F=null,N=null,D=0){return g.isTexture!==!0&&(nn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,N=arguments[1]||null,g=arguments[2],w=arguments[3],D=arguments[4]||0),nn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(g,w,F,N,D)},this.initRenderTarget=function(g){_e.get(g).__webglFramebuffer===void 0&&T.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?T.setTextureCube(g,0):g.isData3DTexture?T.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?T.setTexture2DArray(g,0):T.setTexture2D(g,0),Se.unbindTexture()},this.resetState=function(){L=0,A=0,H=null,Se.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}}const Je=28,nt=22,Ue=15,_t=26,Dt=20,_n=9;function ii(i,e,t=.6,n=_t){const a=n-t,s=_n-t;let o=Math.max(-a,Math.min(a,i)),r=Math.max(-a,Math.min(a,e));return Math.abs(o)>s&&Math.abs(r)>s&&(Math.abs(o)-s<Math.abs(r)-s?o=Math.sign(o)*s:r=Math.sign(r)*s),{x:o,z:r}}function Ff(){const i=new St,e=new $o(.55,16,12);e.scale(1.58,.92,.92);const t=new Xo({color:"#7C3F18",roughness:.45,metalness:.08}),n=new Ae(e,t);i.add(n);const a=new lt({color:"#FFFFFF"}),s=new Yo(.42,.045,8,18),o=new Ae(s,a);o.rotation.y=Math.PI/2,o.position.x=-.46,i.add(o);const r=new Ae(s,a);r.rotation.y=Math.PI/2,r.position.x=.46,i.add(r);const l=new Ae(new ht(.54,.05,.06),a);l.position.set(0,.49,0),i.add(l);for(let c=-2;c<=2;c++){const d=new Ae(new ht(.04,.05,.22),a);d.position.set(c*.11,.49,0),i.add(d)}return i.scale.setScalar(1.22),i}class Nf{constructor(e){U(this,"scene");U(this,"camera");U(this,"renderer");U(this,"entityGroup");U(this,"fxGroup");U(this,"sidelineGroup");U(this,"fieldCanvas");U(this,"fieldCtx");U(this,"fieldTexture");U(this,"rectStadiumGroup");U(this,"plusStadiumGroup");U(this,"plusCanvas");U(this,"plusCtx");U(this,"plusTexture");U(this,"plusCrowdMesh");U(this,"plusCrowdBasePositions",[]);U(this,"fieldShape","rect");U(this,"ambientLight");U(this,"dirLight");U(this,"weatherPoints");U(this,"weatherPositions");U(this,"weatherMaterial");U(this,"weatherState",{type:"none",remaining:0,tint:"#FFFFFF"});U(this,"rumbleRing");U(this,"losLine");U(this,"firstDownLine");U(this,"passTargetRing");U(this,"splatGroup");U(this,"crowdMesh");U(this,"crowdBasePositions",[]);U(this,"crowdHypeTimer",0);U(this,"dummyObj",new Oo);U(this,"discoGroup");U(this,"discoLights",[]);U(this,"discoActive",!1);U(this,"cameraMode","third_person");U(this,"focusX",0);U(this,"focusZ",0);U(this,"attackDir",1);U(this,"focusDirX",1);U(this,"focusDirZ",0);U(this,"camLookCur",new xe(12,1.2,0));U(this,"introCamPos",null);U(this,"introCamLook",null);U(this,"shakeIntensity",0);U(this,"container");U(this,"handleResize",()=>{const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)});this.container=e,this.scene=new Bo,this.scene.background=new Ne("#0B1324"),this.scene.fog=new Ho("#0B1324",.0075);const t=e.clientWidth||window.innerWidth,n=e.clientHeight||window.innerHeight;this.camera=new mn(42,t/n,.5,190),this.camera.position.set(-18.5,13.5,0),this.camera.lookAt(13.5,1.2,0),this.renderer=new If({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(t,n),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!1,e.appendChild(this.renderer.domElement),this.ambientLight=new Go(16777215,1.15),this.scene.add(this.ambientLight),this.dirLight=new ko(16774628,1.15),this.dirLight.position.set(14,38,22),this.scene.add(this.dirLight);const a=new Ae(new Bt(156,156),new gt({color:"#131D33"}));a.rotation.x=-Math.PI/2,a.position.y=-.06,this.scene.add(a),this.rectStadiumGroup=new St,this.scene.add(this.rectStadiumGroup),this.buildStadiumWalls(),this.crowdMesh=this.buildBleacherCrowd(),this.populateCrowd("#002244","#69BE28","#AA0000","#B3995D",.85),this.rectStadiumGroup.add(this.crowdMesh),this.fieldCanvas=document.createElement("canvas"),this.fieldCanvas.width=2048,this.fieldCanvas.height=1024,this.fieldCtx=this.fieldCanvas.getContext("2d"),this.fieldTexture=new oa(this.fieldCanvas),this.fieldTexture.colorSpace=si,this.fieldTexture.anisotropy=8,this.paintField("AFC","NFC","#00338D","#A71930",!1,"D.A.F.T. STADIUM");const s=new Ae(new Bt(Je*2,Ue*2),new gt({map:this.fieldTexture}));s.rotation.x=-Math.PI/2,s.position.y=0,this.rectStadiumGroup.add(s),this.buildGoalpost(-Je+.6,0,0,this.rectStadiumGroup),this.buildGoalpost(Je-.6,0,0,this.rectStadiumGroup),this.plusStadiumGroup=new St,this.plusStadiumGroup.visible=!1,this.scene.add(this.plusStadiumGroup),this.plusCanvas=document.createElement("canvas"),this.plusCanvas.width=2048,this.plusCanvas.height=2048,this.plusCtx=this.plusCanvas.getContext("2d"),this.plusTexture=new oa(this.plusCanvas),this.plusTexture.colorSpace=si,this.plusTexture.anisotropy=8;const o=new Ae(new Bt(_t*2,_t*2),new gt({map:this.plusTexture,transparent:!0,alphaTest:.1}));o.rotation.x=-Math.PI/2,o.position.y=.005,this.plusStadiumGroup.add(o),this.buildPlusStadiumWallsAndGoalposts(),this.plusCrowdMesh=this.buildPlusBleacherCrowd(),this.plusStadiumGroup.add(this.plusCrowdMesh),this.rumbleRing=new Ae(new Fn(.95,1,64),new lt({color:"#EF4444",side:dt,transparent:!0,opacity:.7})),this.rumbleRing.rotation.x=-Math.PI/2,this.rumbleRing.position.y=.08,this.rumbleRing.visible=!1,this.scene.add(this.rumbleRing),this.splatGroup=new St,this.fxGroup=new St,this.sidelineGroup=new St,this.entityGroup=new St,this.scene.add(this.splatGroup),this.scene.add(this.fxGroup),this.scene.add(this.sidelineGroup),this.scene.add(this.entityGroup),this.discoGroup=this.buildHalftimeDisco(),this.discoGroup.visible=!1,this.scene.add(this.discoGroup);const r=new Bt(.42,Ue*2);this.losLine=new Ae(r,new lt({color:"#38BDF8",transparent:!0,opacity:.85,depthWrite:!1})),this.losLine.rotation.x=-Math.PI/2,this.losLine.position.y=.045,this.losLine.visible=!1,this.scene.add(this.losLine),this.firstDownLine=new Ae(r,new lt({color:"#FACC15",transparent:!0,opacity:.92,depthWrite:!1})),this.firstDownLine.rotation.x=-Math.PI/2,this.firstDownLine.position.y=.048,this.firstDownLine.visible=!1,this.scene.add(this.firstDownLine),this.passTargetRing=new Ae(new Fn(.95,1.35,28),new lt({color:"#22C55E",transparent:!0,opacity:.85,side:dt,depthWrite:!1})),this.passTargetRing.rotation.x=-Math.PI/2,this.passTargetRing.position.y=.065,this.passTargetRing.visible=!1,this.scene.add(this.passTargetRing);const l=420;this.weatherPositions=new Float32Array(l*3);for(let d=0;d<l;d++)this.weatherPositions[d*3]=(Math.random()-.5)*64,this.weatherPositions[d*3+1]=Math.random()*24,this.weatherPositions[d*3+2]=(Math.random()-.5)*38;const c=new vi;c.setAttribute("position",new vn(this.weatherPositions,3)),this.weatherMaterial=new zo({color:16777215,size:.35,transparent:!0,opacity:.75}),this.weatherPoints=new Vo(c,this.weatherMaterial),this.weatherPoints.visible=!1,this.scene.add(this.weatherPoints),window.addEventListener("resize",this.handleResize)}buildStadiumWalls(){const e=new gt({color:"#1E293B"}),t=new gt({color:"#F59E0B"}),n=new Ae(new ht(Je*2+8,2.2,1.2),e);n.position.set(0,1.1,-Ue-3.8),this.rectStadiumGroup.add(n);const a=new Ae(new ht(Je*2+8,.25,1.3),t);a.position.set(0,2.25,-Ue-3.8),this.rectStadiumGroup.add(a);for(let l=0;l<4;l++){const c=new gt({color:l%2===0?"#1A2438":"#24324C"}),d=new Ae(new ht(Je*2+10,1.6,2.8),c);d.position.set(0,2.4+l*1.4,-Ue-5.8-l*2.5),this.rectStadiumGroup.add(d);const u=new Ae(new ht(2.8,1.6,Ue*2+8),c);u.position.set(-Je-4.4-l*2.5,2.2+l*1.4,0),this.rectStadiumGroup.add(u);const p=new Ae(new ht(2.8,1.6,Ue*2+8),c);p.position.set(Je+4.4+l*2.5,2.2+l*1.4,0),this.rectStadiumGroup.add(p)}const s=[[-Je-3.5,-Ue-4.5],[Je+3.5,-Ue-4.5],[-Je-3.5,Ue+4.5],[Je+3.5,Ue+4.5]],o=new gt({color:"#475569"}),r=new lt({color:"#FEF9C3"});for(const[l,c]of s){const d=new Ae(new zt(.35,.5,13,8),o);d.position.set(l,6.5,c),this.rectStadiumGroup.add(d);const u=new Ae(new ht(3.2,1.4,.6),r);u.position.set(l,13.2,c),u.lookAt(0,0,0),this.rectStadiumGroup.add(u)}}buildPlusStadiumWallsAndGoalposts(){const e=new gt({color:"#1E293B"}),t=new gt({color:"#F59E0B"}),n=(p,_,b,x)=>{const h=new Ae(new ht(b,1.35,x),e);h.position.set(p,.675,_),this.plusStadiumGroup.add(h);const f=new Ae(new ht(b+.08,.22,x+.08),t);f.position.set(p,1.42,_),this.plusStadiumGroup.add(f)},a=_t+.65,s=_n+.65,o=a-s,r=s+o/2,l=s*2+.7;n(-a,0,.8,l),n(a,0,.8,l),n(0,-a,l,.8),n(0,a,l,.8),n(-r,-s,o,.8),n(-r,s,o,.8),n(r,-s,o,.8),n(r,s,o,.8),n(-s,-r,.8,o),n(s,-r,.8,o),n(-s,r,.8,o),n(s,r,.8,o),this.buildGoalpost(-_t+.65,0,0,this.plusStadiumGroup),this.buildGoalpost(_t-.65,0,0,this.plusStadiumGroup),this.buildGoalpost(0,-_t+.65,Math.PI/2,this.plusStadiumGroup),this.buildGoalpost(0,_t-.65,Math.PI/2,this.plusStadiumGroup);const c=[[-1,-1],[1,-1],[-1,1],[1,1]],d=new gt({color:"#475569"}),u=new lt({color:"#FEF9C3"});for(const[p,_]of c){for(let h=0;h<3;h++){const f=new gt({color:h%2===0?"#1A2438":"#24324C"}),C=13.8+h*2.6,M=9.5-h*.4,E=new Ae(new ht(M,1.5,M),f);E.position.set(p*(C+2.4),1.4+h*1.35,_*(C+2.4)),this.plusStadiumGroup.add(E)}const b=new Ae(new zt(.35,.5,14,8),d);b.position.set(p*24,7,_*24),this.plusStadiumGroup.add(b);const x=new Ae(new ht(3.2,1.4,.6),u);x.position.set(p*24,14.2,_*24),x.lookAt(0,0,0),this.plusStadiumGroup.add(x)}}buildPlusBleacherCrowd(){this.plusCrowdBasePositions=[];const e=[[-1,-1],[1,-1],[-1,1],[1,1]];for(const[a,s]of e)for(let o=0;o<3;o++){const r=13.8+o*2.6+2.4;for(let l=-2;l<=2;l++)for(let c=-2;c<=2;c++)Math.abs(l)<1&&Math.abs(c)<1||this.plusCrowdBasePositions.push({x:a*r+l*1.55+(Math.random()-.5)*.3,y:2.65+o*1.35,z:s*r+c*1.55+(Math.random()-.5)*.3,phase:Math.random()*Math.PI*2})}const t=new ht(.7,1.05,.7),n=new gt({color:"#FFFFFF"});return new ra(t,n,this.plusCrowdBasePositions.length)}setFieldShape(e){this.fieldShape=e,this.rectStadiumGroup.visible=e==="rect",this.plusStadiumGroup.visible=e==="plus",e==="plus"&&(this.setFootballLines(!1),this.setRumbleRing(!1,1),this.setHalftimeDisco(!1))}paintPlusField(e,t){const n=this.plusCtx,a=this.plusCanvas.width,s=M=>(M+_t)/(_t*2)*a,o=s(-_n),r=s(_n),l=r-o,c=s(-Dt),d=s(Dt);n.clearRect(0,0,a,a),n.save(),n.beginPath(),n.rect(0,o,a,l),n.rect(o,0,l,a),n.clip(),n.fillStyle="#256E35",n.fillRect(0,0,a,a);const u=(d-c)/14;for(let M=0;M<14;M++)n.fillStyle=M%2===0?"#236932":"#2D7D3E",n.fillRect(c+M*u,o,u+1,l);for(let M=0;M<14;M++){const E=c+M*u;E+u>o&&E<r||(n.fillStyle=M%2===0?"#236932":"#2D7D3E",n.fillRect(o,E,l,u+1))}n.fillStyle="#21612E",n.fillRect(o,o,l,l);const p=e[0],_=e[1],b=e[2],x=e[3];n.fillStyle=(p==null?void 0:p.primaryColor)??"#002244",n.fillRect(0,o,c,l),n.fillStyle=(_==null?void 0:_.primaryColor)??"#AA0000",n.fillRect(d,o,a-d,l),n.fillStyle=(b==null?void 0:b.primaryColor)??"#003594",n.fillRect(o,0,l,c),n.fillStyle=(x==null?void 0:x.primaryColor)??"#97233F",n.fillRect(o,d,l,a-d);const h=(M,E,B,L)=>{n.save(),n.translate(M,E),n.rotate(B),n.fillStyle=L,n.globalAlpha=.28;for(const A of[-70,0,70])n.beginPath(),n.moveTo(A+28,0),n.lineTo(A-16,-48),n.lineTo(A-4,-48),n.lineTo(A+40,0),n.lineTo(A-4,48),n.lineTo(A-16,48),n.closePath(),n.fill();n.restore()};h(s(-14.5),a/2,Math.PI,(p==null?void 0:p.secondaryColor)??"#FFFFFF"),h(s(14.5),a/2,0,(_==null?void 0:_.secondaryColor)??"#FFFFFF"),h(a/2,s(-14.5),-Math.PI/2,(b==null?void 0:b.secondaryColor)??"#FFFFFF"),h(a/2,s(14.5),Math.PI/2,(x==null?void 0:x.secondaryColor)??"#FFFFFF"),n.fillStyle="rgba(255,255,255,0.95)",n.font="900 84px Impact, Arial Black, sans-serif",n.textAlign="center",n.textBaseline="middle",n.save(),n.translate(c*.5,a/2),n.rotate(-Math.PI/2),n.fillText(((p==null?void 0:p.name)??"WEST").toUpperCase().slice(0,12),0,0),n.restore(),n.save(),n.translate(d+(a-d)*.5,a/2),n.rotate(Math.PI/2),n.fillText(((_==null?void 0:_.name)??"EAST").toUpperCase().slice(0,12),0,0),n.restore(),n.save(),n.translate(a/2,c*.5),n.fillText(((b==null?void 0:b.name)??"NORTH").toUpperCase().slice(0,12),0,0),n.restore(),n.save(),n.translate(a/2,d+(a-d)*.5),n.fillText(((x==null?void 0:x.name)??"SOUTH").toUpperCase().slice(0,12),0,0),n.restore(),n.strokeStyle="#FFFFFF",n.lineWidth=10,n.beginPath(),n.moveTo(c,o),n.lineTo(c,r),n.moveTo(d,o),n.lineTo(d,r),n.moveTo(o,c),n.lineTo(r,c),n.moveTo(o,d),n.lineTo(r,d),n.stroke(),n.lineWidth=6,n.strokeStyle="rgba(255,255,255,0.72)";for(const M of[10,15]){const E=s(-M),B=s(M);n.beginPath(),n.moveTo(E,o),n.lineTo(E,r),n.moveTo(B,o),n.lineTo(B,r),n.moveTo(o,E),n.lineTo(r,E),n.moveTo(o,B),n.lineTo(r,B),n.stroke()}n.save(),n.translate(a/2,a/2),n.strokeStyle="rgba(250, 204, 21, 0.78)",n.lineWidth=10,n.setLineDash([24,14]),n.beginPath(),n.arc(0,0,210,0,Math.PI*2),n.stroke(),n.setLineDash([]),n.fillStyle="rgba(15, 23, 42, 0.82)",n.strokeStyle="#FACC15",n.lineWidth=10,n.beginPath(),n.arc(0,0,120,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#FACC15",n.font="900 40px Impact, sans-serif",n.fillText(t.toUpperCase().slice(0,14),0,-14),n.fillStyle="#FFFFFF",n.font="900 28px Impact, sans-serif",n.fillText("4-GOAL SCRAMBLE",0,28),n.restore(),n.restore(),n.strokeStyle="#FFFFFF",n.lineWidth=14,n.beginPath(),n.moveTo(o,7),n.lineTo(r,7),n.lineTo(r,o),n.lineTo(a-7,o),n.lineTo(a-7,r),n.lineTo(r,r),n.lineTo(r,a-7),n.lineTo(o,a-7),n.lineTo(o,r),n.lineTo(7,r),n.lineTo(7,o),n.lineTo(o,o),n.closePath(),n.stroke(),this.plusTexture.needsUpdate=!0;const f=e.map(M=>new Ne(M.primaryColor)),C=e.map(M=>new Ne(M.secondaryColor));for(let M=0;M<this.plusCrowdBasePositions.length;M++){const E=this.plusCrowdBasePositions[M],B=Math.floor(Math.random()*Math.max(1,f.length)),L=Math.random()<.72?f[B]:C[B];this.plusCrowdMesh.setColorAt(M,L),this.dummyObj.position.set(E.x,E.y,E.z),this.dummyObj.updateMatrix(),this.plusCrowdMesh.setMatrixAt(M,this.dummyObj.matrix)}this.plusCrowdMesh.instanceColor&&(this.plusCrowdMesh.instanceColor.needsUpdate=!0),this.plusCrowdMesh.instanceMatrix.needsUpdate=!0}buildBleacherCrowd(){this.crowdBasePositions=[];for(let a=0;a<4;a++)for(let s=0;s<46;s++)this.crowdBasePositions.push({x:-Je-2+s/45*(Je*2+4)+(Math.random()-.5)*.4,y:3.7+a*1.4,z:-Ue-5.6-a*2.5+(Math.random()-.5)*.4,phase:Math.random()*Math.PI*2});for(let a=0;a<3;a++)for(let s=0;s<22;s++){const o=-Ue-1+s/21*(Ue*2+2);this.crowdBasePositions.push({x:-Je-4.3-a*2.5,y:3.5+a*1.4,z:o,phase:Math.random()*Math.PI*2}),this.crowdBasePositions.push({x:Je+4.3+a*2.5,y:3.5+a*1.4,z:o,phase:Math.random()*Math.PI*2})}const e=new ht(.68,1.05,.68),t=new gt({color:"#FFFFFF"});return new ra(e,t,this.crowdBasePositions.length)}populateCrowd(e,t,n,a,s){const o=new Ne(e),r=new Ne(t),l=new Ne(n),c=new Ne(a),d=new Ne("#E2E8F0");for(let u=0;u<this.crowdBasePositions.length;u++){const p=Math.random();let _;p<s?_=Math.random()<.72?o:r:p<.96?_=Math.random()<.72?l:c:_=d,this.crowdMesh.setColorAt(u,_);const b=this.crowdBasePositions[u];this.dummyObj.position.set(b.x,b.y,b.z),this.dummyObj.updateMatrix(),this.crowdMesh.setMatrixAt(u,this.dummyObj.matrix)}this.crowdMesh.instanceColor&&(this.crowdMesh.instanceColor.needsUpdate=!0),this.crowdMesh.instanceMatrix.needsUpdate=!0}triggerCrowdHype(e=2.6){this.crowdHypeTimer=Math.max(this.crowdHypeTimer,e)}buildHalftimeDisco(){const e=new St,t=new Ae(new zt(7.2,7.6,.35,32),new lt({color:"#EC4899",transparent:!0,opacity:.55}));t.position.set(0,.18,0),e.add(t);const n=["#EC4899","#22D3EE","#FACC15","#A855F7"];return this.discoLights=[],n.forEach((a,s)=>{const o=new Ae(new Wo(4.2,18,16,1,!0),new lt({color:a,transparent:!0,opacity:.24,side:dt,depthWrite:!1})),r=s/4*Math.PI*2;o.position.set(Math.cos(r)*4.5,9,Math.sin(r)*4.5),e.add(o),this.discoLights.push(o)}),e}setHalftimeDisco(e){this.discoActive=e,this.discoGroup.visible=e}setIntroCamera(e,t){this.introCamPos=e,this.introCamLook=t}clearIntroCamera(){this.introCamPos=null,this.introCamLook=null}buildGoalpost(e,t=0,n=0,a=this.scene){const s=new St,o=new gt({color:"#FACC15"}),r=new gt({color:"#1E293B"}),l=new Ae(new zt(.26,.3,2.5,8),r);l.position.set(0,1.25,0),s.add(l);const c=new Ae(new zt(.14,.14,5.2,8),o);c.rotation.x=Math.PI/2,c.position.set(0,2.6,0),s.add(c);const d=new Ae(new zt(.12,.12,5.2,8),o);d.position.set(0,5.2,-2.6),s.add(d);const u=new Ae(new zt(.12,.12,5.2,8),o);u.position.set(0,5.2,2.6),s.add(u),s.position.set(e,0,t),s.rotation.y=n,a.add(s)}paintField(e,t,n,a,s=!1,o="D.A.F.T. STADIUM",r="#FACC15"){const l=this.fieldCtx,c=this.fieldCanvas.width,d=this.fieldCanvas.height,u=Math.round(c*((Je-nt)/(Je*2))),p=c-u*2,_=20,b=p/_;for(let x=0;x<_;x++)l.fillStyle=x%2===0?"#246B34":"#2C7B3D",l.fillRect(u+x*b,0,b+1,d);l.fillStyle=s?"#1E293B":n,l.fillRect(0,0,u,d),l.fillStyle=s?"#1E293B":a,l.fillRect(c-u,0,u,d),l.save(),l.fillStyle="rgba(255,255,255,0.9)",l.font="900 86px Impact, Arial Black, sans-serif",l.textAlign="center",l.textBaseline="middle",l.save(),l.translate(u*.5,d/2),l.rotate(-Math.PI/2),l.fillText(s?"CHAOS ARENA":e.toUpperCase().slice(0,14),0,0),l.restore(),l.save(),l.translate(c-u*.5,d/2),l.rotate(Math.PI/2),l.fillText(s?"D.A.F.T. CHAOS":t.toUpperCase().slice(0,14),0,0),l.restore(),l.restore(),l.strokeStyle="#FFFFFF",l.lineWidth=14,l.strokeRect(7,7,c-14,d-14),l.lineWidth=8;for(let x=0;x<=10;x++){const h=u+p*x/10;l.beginPath(),l.moveTo(h,0),l.lineTo(h,d),l.stroke()}l.lineWidth=4;for(let x=1;x<100;x++){if(x%10===0)continue;const h=u+p*x/100;l.beginPath(),l.moveTo(h,d*.36),l.lineTo(h,d*.385),l.moveTo(h,d*.615),l.lineTo(h,d*.64),l.stroke()}l.fillStyle="rgba(255,255,255,0.75)",l.font="bold 54px Impact, sans-serif",l.textAlign="center",l.textBaseline="middle",["10","20","30","40","50","40","30","20","10"].forEach((x,h)=>{const f=u+p*(h+1)/10;l.fillText(x,f,d*.14),l.fillText(x,f,d*.86)}),l.save(),l.translate(c/2,d/2),l.fillStyle="rgba(15, 23, 42, 0.78)",l.strokeStyle=r,l.lineWidth=11,l.beginPath(),l.arc(0,0,126,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle=r,l.font="900 42px Impact, sans-serif",l.fillText(o.toUpperCase().slice(0,18),0,-14),l.fillStyle="#FFFFFF",l.font="900 32px Impact, sans-serif",l.fillText(s?"CHAOS":"D.A.F.T.",0,34),l.restore(),l.fillStyle="rgba(255,255,255,0.55)",l.font="900 34px Impact, sans-serif",l.fillText(`★ ${o.toUpperCase()} ★`,c/2,46),l.fillText(`★ ${o.toUpperCase()} ★`,c/2,d-46),this.fieldTexture.needsUpdate=!0}triggerWeather(e,t,n){this.weatherState={type:e,remaining:t,tint:n},this.weatherPoints.visible=e==="rain"||e==="snow",e==="rain"?(this.weatherMaterial.color.set("#93C5FD"),this.weatherMaterial.size=.28,this.weatherMaterial.opacity=.8):e==="snow"&&(this.weatherMaterial.color.set("#FFFFFF"),this.weatherMaterial.size=.48,this.weatherMaterial.opacity=.9)}setRumbleRing(e,t){this.rumbleRing.visible=e,e&&this.rumbleRing.scale.set(t,t,1)}setFootballLines(e,t=0,n=0){this.losLine.visible=e,this.firstDownLine.visible=e,e&&(this.losLine.position.x=t,this.firstDownLine.position.x=Math.max(-nt,Math.min(nt,n)))}setPassTarget(e,t=0,n=0){if(this.passTargetRing.visible=e,e){this.passTargetRing.position.set(t,.065,n);const a=1+Math.sin(performance.now()*.014)*.16;this.passTargetRing.scale.set(a,a,1)}}addBloodSplatter(e,t,n=1.6){for(;this.splatGroup.children.length>=45;)this.splatGroup.remove(this.splatGroup.children[0]);const a=new St,s=["#991B1B","#B91C1C","#7F1D1D","#DC2626"],o=3+Math.floor(Math.random()*4);for(let r=0;r<o;r++){const l=n*(r===0?.65:.2+Math.random()*.32),c=new Ae(new _i(l,12),new lt({color:s[Math.floor(Math.random()*s.length)],transparent:!0,opacity:.72,depthWrite:!1}));c.rotation.x=-Math.PI/2;const d=Math.random()*Math.PI*2,u=r===0?0:n*(.35+Math.random()*.65);c.position.set(Math.cos(d)*u,.025+r*.001,Math.sin(d)*u),a.add(c)}a.position.set(e,0,t),this.splatGroup.add(a)}clearBloodSplatters(){for(;this.splatGroup.children.length>0;)this.splatGroup.remove(this.splatGroup.children[0])}clearSidelines(){for(;this.sidelineGroup.children.length>0;)this.sidelineGroup.remove(this.sidelineGroup.children[0])}addShake(e){this.shakeIntensity=Math.min(1.6,this.shakeIntensity+e)}focusCamera(e,t,n=1,a,s){if(this.focusX=e,this.focusZ=t,this.attackDir=n>=0?1:-1,a!==void 0&&s!==void 0){const o=Math.hypot(a,s);o>.01&&(this.focusDirX=a/o,this.focusDirZ=s/o)}else this.focusDirX=this.attackDir,this.focusDirZ=0}update(e){const t=performance.now()*.001;this.crowdHypeTimer>0&&(this.crowdHypeTimer-=e);const n=this.discoActive||this.crowdHypeTimer>0?.58:.14,a=this.discoActive||this.crowdHypeTimer>0?12:4.2;if(this.fieldShape==="plus"){for(let d=0;d<this.plusCrowdBasePositions.length;d++){const u=this.plusCrowdBasePositions[d],p=Math.abs(Math.sin(t*a+u.phase))*n;this.dummyObj.position.set(u.x,u.y+p,u.z),this.dummyObj.updateMatrix(),this.plusCrowdMesh.setMatrixAt(d,this.dummyObj.matrix)}this.plusCrowdMesh.instanceMatrix.needsUpdate=!0}else{for(let d=0;d<this.crowdBasePositions.length;d++){const u=this.crowdBasePositions[d],p=Math.abs(Math.sin(t*a+u.phase))*n;this.dummyObj.position.set(u.x,u.y+p,u.z),this.dummyObj.updateMatrix(),this.crowdMesh.setMatrixAt(d,this.dummyObj.matrix)}this.crowdMesh.instanceMatrix.needsUpdate=!0}this.discoActive&&(this.discoGroup.rotation.y+=e*1.9,this.discoLights.forEach((d,u)=>{d.rotation.z=Math.sin(t*3.5+u)*.45})),this.shakeIntensity=Math.max(0,this.shakeIntensity-e*3.8);const s=(Math.random()-.5)*this.shakeIntensity*1.3,o=(Math.random()-.5)*this.shakeIntensity*.8;let r,l;if(this.introCamPos&&this.introCamLook)r=this.introCamPos,l=this.introCamLook;else if(this.discoActive)r=new xe(Math.cos(t*.8)*19,11.5,Math.sin(t*.8)*19),l=new xe(0,2,0);else if(this.fieldShape==="plus")if(this.cameraMode==="third_person"){const d=Math.max(-_t-14,Math.min(_t+14,this.focusX-this.focusDirX*16.5)),u=Math.max(-_t-14,Math.min(_t+14,this.focusZ-this.focusDirZ*16.5));r=new xe(d,15.5,u),l=new xe(this.focusX+this.focusDirX*11+s,1.2+o,this.focusZ+this.focusDirZ*11)}else if(this.cameraMode==="action"){const d=Math.max(-16,Math.min(16,this.focusX*.6)),u=Math.max(-16,Math.min(16,this.focusZ*.6));r=new xe(d,28,u+22),l=new xe(d+s,.8+o,u*.85)}else{const d=Math.max(-5,Math.min(5,this.focusX*.16)),u=Math.max(-5,Math.min(5,this.focusZ*.16));r=new xe(d,70,u+25),l=new xe(d*.35+s,o,u*.35-1.2)}else if(this.cameraMode==="third_person"){const d=this.attackDir,u=Math.max(-Je-16,Math.min(Je+16,this.focusX-d*18.5)),p=Math.max(-Ue*.65,Math.min(Ue*.65,this.focusZ*.6));r=new xe(u,13.5,p),l=new xe(this.focusX+d*13.5+s,1.2+o,this.focusZ*.42)}else if(this.cameraMode==="action"){const d=Math.max(-16,Math.min(16,this.focusX*.72)),u=Math.max(-7,Math.min(7,this.focusZ*.45));r=new xe(d,21.5,22+u),l=new xe(d+s,.8+o,u*.65)}else{const d=Math.max(-9,Math.min(9,this.focusX*.32)),u=Math.max(-4,Math.min(4,this.focusZ*.22));r=new xe(d,38,37+u),l=new xe(d*.45+s,o,u*.45+1)}const c=Math.min(1,e*(this.introCamPos||this.cameraMode==="third_person"?4.8:3.8));if(this.camera.position.lerp(r,c),this.camLookCur.lerp(l,c*1.25),this.camera.lookAt(this.camLookCur),this.weatherState.remaining>0){if(this.weatherState.remaining-=e,this.weatherState.type==="rain"||this.weatherState.type==="snow"){const d=this.weatherState.type==="rain"?32:7,u=this.weatherState.type==="rain"?-4:Math.sin(performance.now()*.002)*3,p=this.weatherPositions;for(let _=0;_<p.length;_+=3)p[_]+=u*e,p[_+1]-=d*e,p[_+1]<0&&(p[_+1]=22+Math.random()*4,p[_]=(Math.random()-.5)*64);this.weatherPoints.geometry.attributes.position.needsUpdate=!0}this.weatherState.type==="rain"?this.ambientLight.color.lerp(new Ne("#8AB4F8"),e*3):this.weatherState.type==="snow"?this.ambientLight.color.lerp(new Ne("#DDF3FF"),e*3):this.weatherState.type==="heat"?this.ambientLight.color.lerp(new Ne("#FFCC80"),e*3):this.weatherState.type==="fog"&&this.ambientLight.color.lerp(new Ne("#CBD5E1"),e*3),this.weatherState.remaining<=0&&(this.weatherState.type="none",this.weatherPoints.visible=!1)}else if(this.discoActive){const d=t*.45%1;this.ambientLight.color.setHSL(d,.45,.72)}else this.ambientLight.color.lerp(new Ne("#FFFFFF"),e*2.5);this.renderer.render(this.scene,this.camera)}worldToScreen(e,t,n){const a=new xe(e,t,n);a.project(this.camera);const s=this.container.clientWidth||window.innerWidth,o=this.container.clientHeight||window.innerHeight;return{x:(a.x*.5+.5)*s,y:(-a.y*.5+.5)*o,visible:a.z<1}}}class Of{constructor(){U(this,"ctx",null);U(this,"masterGain",null);U(this,"muted",!1);U(this,"musicMuted",!1);U(this,"voiceMuted",!1);U(this,"silentSim",!1);U(this,"currentSpeed",1);U(this,"lastPlayed",new Map);U(this,"lastVoiceTime",0);U(this,"cachedVoices",[]);U(this,"musicMode","none");U(this,"musicTimer",null);U(this,"musicStep",0);U(this,"pendingFanfareTeam",null);var e,t;if(typeof window<"u"){if("speechSynthesis"in window){const a=()=>{this.cachedVoices=window.speechSynthesis.getVoices().filter(s=>s.lang.startsWith("en"))};a(),(t=(e=window.speechSynthesis).addEventListener)==null||t.call(e,"voiceschanged",a)}const n=()=>{this.unlock()};window.addEventListener("pointerdown",n,{passive:!0}),window.addEventListener("click",n,{passive:!0}),window.addEventListener("keydown",n,{passive:!0})}}ensureCtx(){if(this.muted||this.silentSim)return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.ctx=new e;const t=this.ctx.createDynamicsCompressor();t.threshold.value=-10,t.knee.value=18,t.ratio.value=6,t.attack.value=.005,t.release.value=.15,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=2.4,this.masterGain.connect(t),t.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume().then(()=>{this.onCtxRunning()}).catch(()=>{}),this.ctx}getOutput(){const e=this.ensureCtx();return e?this.masterGain??e.destination:null}onCtxRunning(){if(this.pendingFanfareTeam&&!this.muted&&!this.silentSim){const e=this.pendingFanfareTeam;this.pendingFanfareTeam=null,this.championshipFanfare(e)}this.musicMode!=="none"&&this.musicTimer===null&&this.startMusicLoop()}isAudioRunning(){return!!(this.ctx&&this.ctx.state==="running")}throttle(e,t){const n=performance.now(),a=this.lastPlayed.get(e)??0;return n-a<t?!1:(this.lastPlayed.set(e,n),!0)}unlock(){const e=this.ensureCtx();e&&(e.state==="suspended"?e.resume().then(()=>this.onCtxRunning()).catch(()=>{}):e.state==="running"&&this.onCtxRunning())}setMuted(e){this.muted=e,this.masterGain&&this.ctx&&this.masterGain.gain.setValueAtTime(e?0:2.4,this.ctx.currentTime),e&&typeof window<"u"&&"speechSynthesis"in window&&window.speechSynthesis.cancel()}setMusicMode(e){this.musicMode===e&&(e==="none"||this.musicTimer!==null)||(this.musicMode=e,this.musicStep=0,this.musicTimer!==null&&(window.clearInterval(this.musicTimer),this.musicTimer=null),e!=="none"&&this.startMusicLoop())}startMusicLoop(){if(typeof window>"u"||this.musicMode==="none")return;this.musicTimer!==null&&(window.clearInterval(this.musicTimer),this.musicTimer=null);const e=this.musicMode==="victory"?210:230;this.musicTimer=window.setInterval(()=>{if(this.muted||this.musicMuted||this.silentSim||this.musicMode==="none"||this.currentSpeed>=10&&this.musicMode==="gameplay")return;const t=this.ensureCtx();if(!t||t.state!=="running")return;const n=this.getOutput();n&&this.playMusicStep(t,n,this.musicStep++)},e)}playMusicStep(e,t,n){const a=e.currentTime,s=n%16;if(this.musicMode==="victory"){const l=[130.81,0,196,0,174.61,0,196,0,220,0,196,0,174.61,196,130.81,0],c=[523.25,0,659.25,783.99,1046.5,0,783.99,0,880,783.99,659.25,587.33,523.25,659.25,783.99,0];if(l[s]>0){const d=e.createOscillator(),u=e.createGain();d.type="triangle",d.frequency.setValueAtTime(l[s],a),u.gain.setValueAtTime(.055,a),u.gain.exponentialRampToValueAtTime(.001,a+.19),d.connect(u),u.connect(t),d.start(a),d.stop(a+.2)}if(c[s]>0){const d=e.createOscillator(),u=e.createGain(),p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=2100,d.type="sawtooth",d.frequency.setValueAtTime(c[s],a),u.gain.setValueAtTime(.032,a),u.gain.exponentialRampToValueAtTime(.001,a+.18),d.connect(p),p.connect(u),u.connect(t),d.start(a),d.stop(a+.19)}s%4===0&&this.playDrumKick(e,t,a,.08),s%4===2&&this.playDrumHat(e,t,a,.035);return}const o=[98,0,98,116.54,130.81,0,116.54,98,87.31,0,87.31,98,116.54,0,130.81,146.83],r=[392,0,0,0,466.16,0,523.25,0,0,0,392,0,587.33,0,523.25,0];if(o[s]>0){const l=e.createOscillator(),c=e.createGain();l.type="triangle",l.frequency.setValueAtTime(o[s],a),c.gain.setValueAtTime(.048,a),c.gain.exponentialRampToValueAtTime(.001,a+.19),l.connect(c),c.connect(t),l.start(a),l.stop(a+.2)}if(r[s]>0){const l=e.createOscillator(),c=e.createGain(),d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=1500,l.type="sawtooth",l.frequency.setValueAtTime(r[s],a),c.gain.setValueAtTime(.02,a),c.gain.exponentialRampToValueAtTime(.001,a+.17),l.connect(d),d.connect(c),c.connect(t),l.start(a),l.stop(a+.18)}s%4===0&&this.playDrumKick(e,t,a,.07),s%2===1&&this.playDrumHat(e,t,a,.022)}playDrumKick(e,t,n,a){const s=e.createOscillator(),o=e.createGain();s.type="sine",s.frequency.setValueAtTime(125,n),s.frequency.exponentialRampToValueAtTime(40,n+.11),o.gain.setValueAtTime(a,n),o.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(o),o.connect(t),s.start(n),s.stop(n+.13)}playDrumHat(e,t,n,a){const s=Math.floor(e.sampleRate*.035),o=e.createBuffer(1,s,e.sampleRate),r=o.getChannelData(0);for(let u=0;u<s;u++)r[u]=(Math.random()*2-1)*(1-u/s);const l=e.createBufferSource();l.buffer=o;const c=e.createBiquadFilter();c.type="highpass",c.frequency.value=6e3;const d=e.createGain();d.gain.setValueAtTime(a,n),d.gain.exponentialRampToValueAtTime(.001,n+.035),l.connect(c),c.connect(d),d.connect(t),l.start(n)}pickVoice(e){if(this.cachedVoices.length===0&&typeof window<"u"&&"speechSynthesis"in window&&(this.cachedVoices=window.speechSynthesis.getVoices().filter(n=>n.lang.startsWith("en"))),this.cachedVoices.length===0)return null;const t=e==="deep"?0:e==="hype"?Math.min(1,this.cachedVoices.length-1):e==="gloomy"?0:e==="wacky"?this.cachedVoices.length-1:Math.floor(this.cachedVoices.length/2);return this.cachedVoices[t]??this.cachedVoices[0]}toneIntroStab(e){const t=this.ensureCtx();if(!t)return;const n=t.currentTime,a=t.createOscillator(),s=t.createGain();e==="deep"?(a.type="sawtooth",a.frequency.setValueAtTime(110,n),a.frequency.exponentialRampToValueAtTime(75,n+.12),s.gain.setValueAtTime(.05,n),s.gain.exponentialRampToValueAtTime(.001,n+.13)):e==="gloomy"?(a.type="triangle",a.frequency.setValueAtTime(293.66,n),a.frequency.linearRampToValueAtTime(246.94,n+.18),s.gain.setValueAtTime(.045,n),s.gain.exponentialRampToValueAtTime(.001,n+.19)):e==="hype"?(a.type="square",a.frequency.setValueAtTime(440,n),a.frequency.setValueAtTime(587.33,n+.04),s.gain.setValueAtTime(.035,n),s.gain.exponentialRampToValueAtTime(.001,n+.1)):e==="wacky"?(a.type="sine",a.frequency.setValueAtTime(320,n),a.frequency.exponentialRampToValueAtTime(920,n+.09),s.gain.setValueAtTime(.045,n),s.gain.exponentialRampToValueAtTime(.001,n+.1)):(a.type="triangle",a.frequency.setValueAtTime(523.25,n),s.gain.setValueAtTime(.035,n),s.gain.exponentialRampToValueAtTime(.001,n+.08)),a.connect(s),s.connect(this.masterGain??t.destination),a.start(n),a.stop(n+.21)}speakTone(e,t="pa",n="normal"){if(this.muted||this.voiceMuted||this.silentSim||this.currentSpeed>=5)return;const a=performance.now(),s=n==="high"?400:1450;if(a-this.lastVoiceTime<s)return;this.lastVoiceTime=a,this.toneIntroStab(t);const o={deep:{pitch:.42,rate:1.02},gloomy:{pitch:.56,rate:.86},hype:{pitch:1.26,rate:1.32},wacky:{pitch:1.5,rate:1.38},pa:{pitch:.94,rate:1.18}},{pitch:r,rate:l}=o[t];if(typeof window<"u"&&"speechSynthesis"in window)try{if(n==="high")window.speechSynthesis.cancel();else if(window.speechSynthesis.speaking)return;const c=new SpeechSynthesisUtterance(e);c.rate=l,c.pitch=r,c.volume=.82;const d=this.pickVoice(t);d&&(c.voice=d),window.speechSynthesis.speak(c)}catch{}}speakPixel(e,t="normal"){this.speakTone(e,t==="high"?"hype":"pa",t)}announceAbility(e,t){const n=e.replace(/\([^)]*\)/g,"").replace(/[^a-zA-Z0-9\s'-]/g,"").trim();if(!n)return;let a="pa";t==="cartoon_gore"||t==="dash_slam"||t==="illegal_cheap_shot"||t==="rolling_hazard"?a="deep":t==="aura_debuff"||t==="weather_global"||t==="stat_reverse"||t==="timed_backfire"||t==="turf_crack"?a="gloomy":t==="annoying_chant"||t==="big_head_mode"||t==="self_buff"||t==="barricade_wall"?a="hype":(t==="flip_upside_down"||t==="mass_teleport"||t==="chaos_gamble"||t==="wind_tunnel")&&(a="wacky"),this.speakTone(n,a,"normal")}announceTeamChant(e){this.crowdCheer(),this.speakTone(e,"hype","normal")}announceFirstDown(e,t){e?(this.crowdBoo(),this.speakTone(`BOO! First down ${t}!`,"gloomy","high")):(this.crowdCheer(),this.speakTone(`FIRST DOWN ${t}!`,"hype","high"))}announcePenalty(e){this.crowdBoo(),this.speakTone(`FLAG ON THE PLAY! ${e}`,"pa","high")}announceBlindRef(){this.crowdBoo(),this.speakTone("No flag! The ref missed it!","wacky","normal")}crowdCheer(){if(this.currentSpeed>=10||!this.throttle("cheer",700))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=Math.floor(e.sampleRate*.65),a=e.createBuffer(1,n,e.sampleRate),s=a.getChannelData(0);for(let c=0;c<n;c++){const d=Math.sin(c/n*Math.PI);s[c]=(Math.random()*2-1)*d}const o=e.createBufferSource();o.buffer=a;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(920,t),r.Q.value=1.1;const l=e.createGain();l.gain.setValueAtTime(.09,t),o.connect(r),r.connect(l),l.connect(this.masterGain??e.destination),o.start(t)}crowdBoo(){if(this.currentSpeed>=10||!this.throttle("boo",700))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime;[165,198,224].forEach(n=>{const a=e.createOscillator(),s=e.createGain();a.type="sawtooth",a.frequency.setValueAtTime(n,t),a.frequency.linearRampToValueAtTime(n*.84,t+.55),s.gain.setValueAtTime(.001,t),s.gain.linearRampToValueAtTime(.025,t+.12),s.gain.exponentialRampToValueAtTime(.001,t+.58),a.connect(s),s.connect(this.masterGain??e.destination),a.start(t),a.stop(t+.6)})}playHalftimeBeat(e){if(this.currentSpeed>=10||!this.throttle("ht_beat",220))return;const t=this.ensureCtx();if(!t)return;const n=t.currentTime,a=[130.81,164.81,196,220,196,164.81,146.83,196],s=[523.25,659.25,587.33,783.99,659.25,880,783.99,1046.5],o=t.createOscillator(),r=t.createGain();o.type="square",o.frequency.setValueAtTime(a[e%a.length],n),r.gain.setValueAtTime(.045,n),r.gain.exponentialRampToValueAtTime(.001,n+.18),o.connect(r),r.connect(this.masterGain??t.destination),o.start(n),o.stop(n+.19);const l=t.createOscillator(),c=t.createGain();l.type="triangle",l.frequency.setValueAtTime(s[e%s.length],n),c.gain.setValueAtTime(.04,n),c.gain.exponentialRampToValueAtTime(.001,n+.16),l.connect(c),c.connect(this.masterGain??t.destination),l.start(n),l.stop(n+.18)}announceStart(e){if(!this.throttle("start",450))return;const t=this.ensureCtx();if(t&&this.currentSpeed<10){const n=t.currentTime;[330,440,659].forEach((a,s)=>{const o=t.createOscillator(),r=t.createGain();o.type="triangle";const l=n+s*.04;o.frequency.setValueAtTime(a,l),r.gain.setValueAtTime(.045,l),r.gain.exponentialRampToValueAtTime(.001,l+.08),o.connect(r),r.connect(this.masterGain??t.destination),o.start(l),o.stop(l+.09)})}this.speakTone(e??(Math.random()<.5?"HIKE!":"GO!"),"hype","high")}announcePileup(){this.speakTone("MASSIVE PILE UP!","deep","high")}playDeadTone(){if(this.currentSpeed>=10||!this.throttle("dead",350))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),a=e.createGain();n.type="triangle",n.frequency.setValueAtTime(260,t),n.frequency.exponentialRampToValueAtTime(155,t+.16),a.gain.setValueAtTime(.08,t),a.gain.exponentialRampToValueAtTime(.001,t+.18),n.connect(a),a.connect(this.masterGain??e.destination),n.start(t),n.stop(t+.19)}tackle(){if(this.currentSpeed>=10||!this.throttle("tackle",120))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),a=e.createGain();n.type="triangle",n.frequency.setValueAtTime(150,t),n.frequency.exponentialRampToValueAtTime(42,t+.11),a.gain.setValueAtTime(.13,t),a.gain.exponentialRampToValueAtTime(.001,t+.13),n.connect(a),a.connect(this.masterGain??e.destination),n.start(t),n.stop(t+.14)}ability(e="zap"){if(this.currentSpeed>=10||!this.throttle(`ab_${e}`,140))return;const t=this.ensureCtx();if(!t)return;const n=t.currentTime,a=t.createOscillator(),s=t.createGain();e==="boing"?(a.type="sine",a.frequency.setValueAtTime(220,n),a.frequency.exponentialRampToValueAtTime(540,n+.14),s.gain.setValueAtTime(.075,n),s.gain.exponentialRampToValueAtTime(.001,n+.16)):e==="flag"?(a.type="square",a.frequency.setValueAtTime(620,n),a.frequency.setValueAtTime(840,n+.05),s.gain.setValueAtTime(.04,n),s.gain.exponentialRampToValueAtTime(.001,n+.13)):e==="heal"?(a.type="sine",a.frequency.setValueAtTime(440,n),a.frequency.setValueAtTime(554,n+.05),a.frequency.setValueAtTime(659,n+.1),s.gain.setValueAtTime(.07,n),s.gain.exponentialRampToValueAtTime(.001,n+.2)):e==="boom"?(a.type="sawtooth",a.frequency.setValueAtTime(115,n),a.frequency.exponentialRampToValueAtTime(34,n+.22),s.gain.setValueAtTime(.11,n),s.gain.exponentialRampToValueAtTime(.001,n+.24)):(a.type="triangle",a.frequency.setValueAtTime(360,n),a.frequency.exponentialRampToValueAtTime(185,n+.11),s.gain.setValueAtTime(.065,n),s.gain.exponentialRampToValueAtTime(.001,n+.13)),a.connect(s),s.connect(this.masterGain??t.destination),a.start(n),a.stop(n+.26)}ko(){if(this.currentSpeed>=10||!this.throttle("ko",150))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),a=e.createGain();n.type="sine",n.frequency.setValueAtTime(460,t),n.frequency.exponentialRampToValueAtTime(105,t+.22),a.gain.setValueAtTime(.09,t),a.gain.exponentialRampToValueAtTime(.001,t+.24),n.connect(a),a.connect(this.masterGain??e.destination),n.start(t),n.stop(t+.26)}sadTrombone(){if(this.currentSpeed>=8||!this.throttle("sad",700))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime;[311.13,293.66,277.18,261.63].forEach((n,a)=>{const s=e.createOscillator(),o=e.createGain();s.type="sawtooth";const r=t+a*.15;s.frequency.setValueAtTime(n,r),a===3&&s.frequency.linearRampToValueAtTime(n-24,r+.28);const l=a===3?.32:.14;o.gain.setValueAtTime(.05,r),o.gain.exponentialRampToValueAtTime(.001,r+l),s.connect(o),o.connect(this.masterGain??e.destination),s.start(r),s.stop(r+l+.02)})}touchdown(e){if(!this.throttle("td",900))return;const t=this.ensureCtx();if(t&&this.currentSpeed<15){const n=t.currentTime;[261.63,329.63,392,523.25].forEach((a,s)=>{const o=t.createOscillator(),r=t.createGain();o.type="triangle";const l=n+s*.045;o.frequency.setValueAtTime(a,l),r.gain.setValueAtTime(.001,l),r.gain.linearRampToValueAtTime(.065,l+.04),r.gain.exponentialRampToValueAtTime(.001,l+.72),o.connect(r),r.connect(this.masterGain??t.destination),o.start(l),o.stop(l+.75)})}this.speakTone(e?`TOUCHDOWN ${e}!`:"TOUCHDOWN!","hype","high")}goreSplat(){if(this.currentSpeed>=10||!this.throttle("gore",160))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=Math.floor(e.sampleRate*.12),a=e.createBuffer(1,n,e.sampleRate),s=a.getChannelData(0);for(let c=0;c<n;c++)s[c]=(Math.random()*2-1)*Math.exp(-c/(n*.35));const o=e.createBufferSource();o.buffer=a;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(620,t),r.frequency.exponentialRampToValueAtTime(150,t+.12);const l=e.createGain();l.gain.setValueAtTime(.14,t),l.gain.exponentialRampToValueAtTime(.001,t+.12),o.connect(r),r.connect(l),l.connect(this.masterGain??e.destination),o.start(t)}chantHorn(){if(this.currentSpeed>=8||!this.throttle("chant",550))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime;[0,.13,.26].forEach((n,a)=>{const s=e.createOscillator(),o=e.createGain();s.type="square",s.frequency.setValueAtTime(a===2?392:293.66,t+n),o.gain.setValueAtTime(.05,t+n),o.gain.exponentialRampToValueAtTime(.001,t+n+(a===2?.22:.1)),s.connect(o),o.connect(this.masterGain??e.destination),s.start(t+n),s.stop(t+n+.24)})}teleportWhoosh(){if(this.currentSpeed>=10||!this.throttle("tp",220))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),a=e.createGain();n.type="sine",n.frequency.setValueAtTime(180,t),n.frequency.exponentialRampToValueAtTime(1100,t+.11),n.frequency.exponentialRampToValueAtTime(240,t+.22),a.gain.setValueAtTime(.075,t),a.gain.exponentialRampToValueAtTime(.001,t+.24),n.connect(a),a.connect(this.masterGain??e.destination),n.start(t),n.stop(t+.25)}bigHeadBoing(){if(this.currentSpeed>=10||!this.throttle("bighead",260))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),a=e.createGain();n.type="triangle",n.frequency.setValueAtTime(140,t),n.frequency.exponentialRampToValueAtTime(680,t+.22),a.gain.setValueAtTime(.095,t),a.gain.exponentialRampToValueAtTime(.001,t+.25),n.connect(a),a.connect(this.masterGain??e.destination),n.start(t),n.stop(t+.27)}flipWhoosh(){if(this.currentSpeed>=10||!this.throttle("flip",220))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),a=e.createGain();n.type="sine",n.frequency.setValueAtTime(640,t),n.frequency.exponentialRampToValueAtTime(180,t+.16),a.gain.setValueAtTime(.075,t),a.gain.exponentialRampToValueAtTime(.001,t+.18),n.connect(a),a.connect(this.masterGain??e.destination),n.start(t),n.stop(t+.2)}passThrow(){if(this.currentSpeed>=10||!this.throttle("pass",180))return;const e=this.ensureCtx();if(!e)return;const t=e.currentTime,n=e.createOscillator(),a=e.createGain();n.type="sine",n.frequency.setValueAtTime(300,t),n.frequency.exponentialRampToValueAtTime(580,t+.1),a.gain.setValueAtTime(.06,t),a.gain.exponentialRampToValueAtTime(.001,t+.12),n.connect(a),a.connect(this.masterGain??e.destination),n.start(t),n.stop(t+.13)}championshipFanfare(e){this.setMusicMode("victory");const t=this.ensureCtx(),n=this.getOutput();if(!(!t||!n)){if(t.state==="suspended"){this.pendingFanfareTeam=e;return}if(t&&n){const a=t.currentTime,s=[{t:0,dur:.18,notes:[523.25,261.63],vol:.14},{t:.17,dur:.18,notes:[659.25,329.63],vol:.15},{t:.34,dur:.18,notes:[783.99,392],vol:.16},{t:.52,dur:.22,notes:[659.25,392],vol:.15},{t:.72,dur:1.25,notes:[523.25,659.25,783.99,1046.5],vol:.18}];for(const p of s)for(const _ of p.notes){const b=t.createOscillator(),x=t.createGain();b.type="sawtooth",b.frequency.setValueAtTime(_,a+p.t);const h=t.createBiquadFilter();h.type="lowpass",h.frequency.setValueAtTime(2400,a+p.t),x.gain.setValueAtTime(.001,a+p.t),x.gain.linearRampToValueAtTime(p.vol/p.notes.length,a+p.t+.03),x.gain.exponentialRampToValueAtTime(.001,a+p.t+p.dur),b.connect(h),h.connect(x),x.connect(n),b.start(a+p.t),b.stop(a+p.t+p.dur+.03)}[.25,.65,1.05,1.45].forEach(p=>{const _=Math.floor(t.sampleRate*.22),b=t.createBuffer(1,_,t.sampleRate),x=b.getChannelData(0);for(let M=0;M<_;M++)x[M]=(Math.random()*2-1)*Math.pow(1-M/_,2.2);const h=t.createBufferSource();h.buffer=b;const f=t.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(1400+Math.random()*900,a+p);const C=t.createGain();C.gain.setValueAtTime(.14,a+p),h.connect(f),f.connect(C),C.connect(n),h.start(a+p)});const o=Math.floor(t.sampleRate*2),r=t.createBuffer(1,o,t.sampleRate),l=r.getChannelData(0);for(let p=0;p<o;p++){const _=Math.sin(p/o*Math.PI);l[p]=(Math.random()*2-1)*_}const c=t.createBufferSource();c.buffer=r;const d=t.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(980,a),d.Q.value=.9;const u=t.createGain();u.gain.setValueAtTime(.15,a),c.connect(d),d.connect(u),u.connect(n),c.start(a)}this.speakTone(`CHAMPIONS! The ${e}! Payson's Favorite Football team!`,"hype","high")}}}const W=new Of,$t=Ko,Bf=new _i(1,20),Ia=new Fn(.95,1.25,24),Fa=new _i(1,32);function Na(i){return-nt+i/100*(nt*2)}function Hf(i){return Math.max(0,Math.min(100,(i+nt)/(nt*2)*100))}class Gf{constructor(e,t){U(this,"units",[]);U(this,"sidelineActors",[]);U(this,"football");U(this,"extraBalls",[]);U(this,"mode","football");U(this,"isFootballRules",!1);U(this,"isChaos4Mode",!1);U(this,"isPlusDivisionMode",!1);U(this,"isDivisionFourWay",!1);U(this,"fastSimMode",!1);U(this,"fastSimCapturedResult",null);U(this,"plusResetTimer",0);U(this,"plusBenchIndices",{});U(this,"roundNumber",1);U(this,"matchTime",0);U(this,"matchActive",!1);U(this,"speedMultiplier",1);U(this,"paused",!1);U(this,"controlledUid",null);U(this,"selectedUid",null);U(this,"favoriteTeamId",null);U(this,"activeChant",null);U(this,"rumbleRadius",31);U(this,"fbState",{active:!1,format:"quarters",quarter:1,scoreA:0,scoreB:0,possession:"A",down:1,yardsToGo:10,ballOnYard:25,playPhase:"huddle",phaseBanner:"",clockRemaining:32,isNeutralSite:!1,stadiumName:"Lumen Field"});U(this,"homeTeam",null);U(this,"awayTeam",null);U(this,"chaosTeams",[]);U(this,"fbPhaseTimer",0);U(this,"fbPlayElapsed",0);U(this,"fbPlayType","pass");U(this,"fbInitialPossession","A");U(this,"fbSideATeams",[]);U(this,"fbSideBTeams",[]);U(this,"fbFirstDownYard",35);U(this,"benchPoolA",[]);U(this,"benchPoolB",[]);U(this,"halftimeStep",0);U(this,"halftimeBeatTimer",0);U(this,"chantAutoTimer",9);U(this,"stadium");U(this,"callbacks");U(this,"nextUid",1);U(this,"nextFeedId",1);U(this,"projectiles",[]);U(this,"goreParticles",[]);U(this,"hazards",[]);U(this,"bursts",[]);U(this,"walls",[]);U(this,"windTunnels",[]);U(this,"rollingHazards",[]);U(this,"turfCracks",[]);U(this,"globalWeatherSlow",1);U(this,"globalWeatherTimer",0);U(this,"globalWeatherCasterFaction",null);U(this,"keys",new Set);U(this,"raycaster",new qo);U(this,"mouseNdc",new Tt);U(this,"onKeyDown",e=>{const t=e.code;if(this.keys.add(t),this.controlledUid!==null&&this.matchActive&&!this.paused){const n=this.units.find(a=>a.uid===this.controlledUid&&a.alive);if(!n)return;if(t==="Space")e.preventDefault(),this.playerSpaceAction(n);else if(t>="Digit1"&&t<="Digit5"){const a=parseInt(t.replace("Digit",""),10)-1;this.tryCastAbility(n,a)}else t==="Escape"&&(this.controlledUid=null)}});U(this,"onKeyUp",e=>{this.keys.delete(e.code)});this.stadium=e,this.callbacks=t,this.football=this.createFootballEntity(),window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp)}createFootballEntity(){const e=Ff();e.visible=!1,this.stadium.entityGroup.add(e);const t=new Ae(new Fn(.95,1.4,28),new lt({color:"#FACC15",transparent:!0,opacity:.78,side:dt}));return t.rotation.x=-Math.PI/2,t.position.y=.06,t.visible=!1,this.stadium.fxGroup.add(t),{active:!1,x:0,y:2,z:0,vx:0,vy:0,vz:0,carrierUid:null,pickupLockTimer:0,inPassFlight:!1,passTargetX:0,passTargetZ:0,passFlightTime:1,passElapsed:0,passStartX:0,passStartZ:0,passThrowerSide:"A",mesh:e,beacon:t}}pickUnitAtScreen(e,t){const n=this.stadium.renderer.domElement.getBoundingClientRect();this.mouseNdc.x=(e-n.left)/n.width*2-1,this.mouseNdc.y=-((t-n.top)/n.height)*2+1,this.raycaster.setFromCamera(this.mouseNdc,this.stadium.camera);const a=this.units.filter(o=>o.alive).map(o=>o.sprite),s=this.raycaster.intersectObjects(a,!1);if(s.length>0){const o=s[0].object;return this.units.find(r=>r.sprite===o)??null}return null}clearFieldObjects(){for(const e of this.projectiles)this.stadium.entityGroup.remove(e.sprite);for(const e of this.hazards)this.stadium.fxGroup.remove(e.mesh);for(const e of this.walls)this.stadium.entityGroup.remove(e.mesh);for(const e of this.windTunnels)this.stadium.fxGroup.remove(e.mesh);for(const e of this.rollingHazards)this.stadium.entityGroup.remove(e.sprite);for(const e of this.turfCracks)this.stadium.fxGroup.remove(e.mesh);this.projectiles=[],this.hazards=[],this.walls=[],this.windTunnels=[],this.rollingHazards=[],this.turfCracks=[]}clearArena(){for(const e of this.units)this.stadium.entityGroup.remove(e.sprite),this.stadium.fxGroup.remove(e.shadow),this.stadium.fxGroup.remove(e.ring),this.stadium.fxGroup.remove(e.auraMesh);for(const e of this.extraBalls)this.stadium.entityGroup.remove(e.mesh),this.stadium.fxGroup.remove(e.beacon);for(const e of this.goreParticles)this.stadium.entityGroup.remove(e.sprite);for(const e of this.bursts)this.stadium.fxGroup.remove(e.mesh);this.clearFieldObjects(),this.stadium.clearBloodSplatters(),this.stadium.clearSidelines(),this.stadium.setFootballLines(!1),this.stadium.setPassTarget(!1),this.stadium.setRumbleRing(!1,31),this.stadium.setHalftimeDisco(!1),this.stadium.clearIntroCamera(),this.stadium.setFieldShape("rect"),this.stadium.triggerWeather("none",0,"#FFFFFF"),this.speedMultiplier=1,W.currentSpeed=1,this.units=[],this.sidelineActors=[],this.extraBalls=[],this.goreParticles=[],this.bursts=[],this.controlledUid=null,this.selectedUid=null,this.activeChant=null,this.globalWeatherTimer=0,this.globalWeatherSlow=1,this.football.carrierUid=null,this.football.inPassFlight=!1,this.football.mesh.visible=!1,this.football.beacon.visible=!1,this.fbState.active=!1,this.isChaos4Mode=!1,this.isPlusDivisionMode=!1,this.plusResetTimer=0,this.plusBenchIndices={}}spawnSidelineCast(e,t,n=[]){this.stadium.clearSidelines(),this.sidelineActors=[];const a=(s,o,r,l,c,d,u,p)=>{const _=new Jt(new en({map:r,transparent:!0,depthWrite:!1}));_.scale.set(d,d,1),_.position.set(l,d*.45,c),this.stadium.sidelineGroup.add(_),this.sidelineActors.push({kind:s,side:o,team:u,benchIndex:p,homeX:l,homeZ:c,x:l,y:0,z:c,phase:Math.random()*Math.PI*2,sprite:_,calloutText:"",calloutTimer:0})};a("mascot","A",Ot(e,"normal"),-8,-Ue-1.9,3.3,e),a("coach","A",la(e),-2,-Ue-1.9,2.3,e),[-16,-12,6].forEach(s=>a("cheerleader","A",qn(e),s,-Ue-1.9,2.1,e)),this.benchPoolA.forEach((s,o)=>a("bench","A",yn(e,s,{tired:!1,head:0,arms:0,legs:0,dead:!1}),10+o*2.4,-Ue-1.9,2,e,o)),a("mascot","B",Ot(t,"normal"),8,Ue+1.9,3.3,t),a("coach","B",la(t),2,Ue+1.9,2.3,t),[16,12,-6].forEach(s=>a("cheerleader","B",qn(t),s,Ue+1.9,2.1,t)),this.benchPoolB.forEach((s,o)=>a("bench","B",yn(t,s,{tired:!1,head:0,arms:0,legs:0,dead:!1}),-10-o*2.4,Ue+1.9,2,t,o)),n.forEach((s,o)=>{a("mascot",o===0?"A":"B",Ot(s,"normal"),o===0?-18:18,o===0?Ue+1.9:-Ue-1.9,3.1,s)}),a("ref","NEUTRAL",ca(),0,-Ue+1.4,2.4)}startFootballMatch(e,t,n,a,s,o,r="quarters",l=!1,c=!1){this.clearArena(),this.stadium.cameraMode="third_person",this.mode="football",this.isFootballRules=!0,this.isChaos4Mode=!1,this.isDivisionFourWay=!1,this.roundNumber=1,this.matchTime=0,this.matchActive=!0,this.fbSideATeams=e,this.fbSideBTeams=t;const d=e[0],u=t[0];this.homeTeam=d,this.awayTeam=u,this.benchPoolA=($t[d.id]??[]).slice(7,10),this.benchPoolB=($t[u.id]??[]).slice(7,10);const p=l?"SUPER BRAWL NEUTRAL DOME":d.stadiumName,_=l?.5:d.homeFanRatio;if(this.stadium.paintField(n,a,s,o,!1,p,l?"#FACC15":d.secondaryColor),this.stadium.populateCrowd(d.primaryColor,d.secondaryColor,u.primaryColor,u.secondaryColor,_),this.spawnSidelineCast(d,u),!l&&d.homeModifier.weatherBias){const h=d.homeModifier.weatherBias;(h==="rain"||h==="snow"||h==="fog"||h==="heat")&&this.stadium.triggerWeather(h,999,d.secondaryColor)}this.spawnFootballRoster(e,"A"),this.spawnFootballRoster(t,"B");const b=Math.random()<.5?"A":"B";this.fbInitialPossession=b,this.fbState={active:!0,format:r,quarter:1,scoreA:0,scoreB:0,possession:b,down:1,yardsToGo:10,ballOnYard:b==="A"?25:75,playPhase:"huddle",phaseBanner:"",clockRemaining:r==="quarters"?32:90,isNeutralSite:l,stadiumName:p,homeTeamId:d.id,awayTeamId:u.id},this.fbFirstDownYard=b==="A"?35:65,!c&&this.speedMultiplier<5?this.startOnFieldIntro():this.setupFootballSnap(r==="quarters"?"Q1 • 1ST & 10":"1ST & 10");const x=l?"NEUTRAL SITE CHAMPIONSHIP (No Home-Field Advantage!)":`HOME: ${p} (${Math.round(_*100)}% Home Crowd • ${d.homeModifier.name})`;this.pushFeed(`🏟️ ${x}`,"#38BDF8","system")}startOnFieldIntro(){var n,a;this.fbState.playPhase="intro_home",this.fbPhaseTimer=4.2,this.fbState.phaseBanner=`HOME: ${(n=this.homeTeam)==null?void 0:n.city.toUpperCase()} ${(a=this.homeTeam)==null?void 0:a.name.toUpperCase()}`;const e=this.units.filter(s=>s.side==="A"),t=this.units.filter(s=>s.side==="B");e.forEach((s,o)=>{s.x=-11,s.z=-9+o*3,s.facing=1,s.sprite.position.set(s.x,1.2,s.z)}),t.forEach((s,o)=>{s.x=11,s.z=-9+o*3,s.facing=-1,s.sprite.position.set(s.x,1.2,s.z)}),this.stadium.setIntroCamera(new xe(-2,7.5,13.5),new xe(-11,1.4,0)),this.stadium.triggerCrowdHype(3.5),this.homeTeam&&W.announceTeamChant(this.homeTeam.easyChant)}skipIntro(){(this.fbState.playPhase==="intro_home"||this.fbState.playPhase==="intro_away")&&(this.stadium.clearIntroCamera(),this.setupFootballSnap(this.fbState.format==="quarters"?"Q1 • 1ST & 10":"1ST & 10"))}skipHalftime(){this.fbState.playPhase==="halftime"&&this.endHalftimeShow()}startChaos4Football(e){this.clearArena(),this.mode="chaos4",this.isFootballRules=!1,this.isChaos4Mode=!0,this.isDivisionFourWay=!1,this.roundNumber=1,this.matchTime=0,this.matchActive=!0,this.chaosTeams=e,this.homeTeam=e[0],this.awayTeam=e[1],this.stadium.paintField(`${e[0].id} & ${e[2].id}`,`${e[1].id} & ${e[3].id}`,e[0].primaryColor,e[1].primaryColor,!1,"4-TEAM CHAOS DOME","#FACC15"),this.stadium.populateCrowd(e[0].primaryColor,e[2].primaryColor,e[1].primaryColor,e[3].primaryColor,.5),this.spawnSidelineCast(e[0],e[1],[e[2],e[3]]);const t=[[-14,-7,1],[14,-7,-1],[-14,7,1],[14,7,-1]];e.forEach((a,s)=>{const[o,r,l]=t[s],c=$t[a.id]??[];for(let d=0;d<5;d++){const u=c[d%c.length],p=this.spawnUnit(a,"FFA",a.id,o+(Math.random()-.5)*4,r+(Math.random()-.5)*4,d!==0,!1,`${(u==null?void 0:u.name)??a.name}`,0,u,!0);p.chaosGoalDir=l,p.role=d===0?"QB":d===1?"RB":"WR1",p.maxHp=d===0?185:85,p.hp=p.maxHp}}),this.fbState={active:!0,format:"first_to_21",quarter:1,scoreA:0,scoreB:0,possession:"A",down:1,yardsToGo:10,ballOnYard:50,playPhase:"live",phaseBanner:"4-TEAM CHAOS FOOTBALL • 2 LIVE BALLS!",clockRemaining:75,isNeutralSite:!0,stadiumName:"4-TEAM CHAOS DOME",chaosScores:e.map(a=>({teamId:a.id,name:a.name,color:a.primaryColor,score:0}))},this.resetBall(this.football,0,-4.5,6);const n=this.createFootballEntity();this.extraBalls.push(n),this.resetBall(n,0,4.5,6),W.announceStart("CHAOS FOOTBALL!"),this.pushFeed(`🏈💥 4-TEAM CHAOS FOOTBALL: ${e.map(a=>a.id).join(" vs ")} with TWO live 3D balls! First to 21 pts wins!`,"#FACC15","system")}startDivisionPlusFootball(e,t){this.clearArena(),this.mode="bracket",this.isFootballRules=!1,this.isChaos4Mode=!0,this.isPlusDivisionMode=!0,this.isDivisionFourWay=!1,this.roundNumber=1,this.matchTime=0,this.matchActive=!0,this.chaosTeams=e,this.homeTeam=e[0],this.awayTeam=e[1],this.plusResetTimer=0,this.plusBenchIndices={},this.stadium.setFieldShape("plus"),this.stadium.paintPlusField(e,t),this.stadium.cameraMode="broadcast",this.stadium.clearSidelines(),this.sidelineActors=[];const n=(r,l,c,d,u,p)=>{const _=new Jt(new en({map:l,transparent:!0,depthWrite:!1}));_.scale.set(u,u,1),_.position.set(c,u*.45,d),this.stadium.sidelineGroup.add(_),this.sidelineActors.push({kind:r,side:"NEUTRAL",team:p,homeX:c,homeZ:d,x:c,y:0,z:d,phase:Math.random()*Math.PI*2,sprite:_,calloutText:"",calloutTimer:0})},a=[[-11.2,-11.2],[11.2,-11.2],[-11.2,11.2],[11.2,11.2]];e.forEach((r,l)=>{const[c,d]=a[l%4];n("mascot",Ot(r,"normal"),c,d,3.3,r),n("cheerleader",qn(r),c*1.18,d*.88,2,r)}),n("ref",ca(),0,-7.8,2.35);const s=["W","E","N","S"],o=["QB","RB","WR1","WR2","OL","DL","CB1"];e.forEach((r,l)=>{const c=s[l%4],d=$t[r.id]??[],u=d.filter(_=>!_.isBench),p=u.length>=7?u:d;this.plusBenchIndices[r.id]=0;for(let _=0;_<7;_++){const b=p[_%p.length],x=this.getPlusCenterSpawnPos(c,_),h=_===0,f=this.spawnUnit(r,"FFA",r.id,x.x,x.z,!h,!1,b?`${b.name} (#${b.number})`:`${r.name} #${_+1}`,0,b,!0);f.plusGoalAxis=c,f.role=o[_%o.length];const C=r.stats.CON.value;f.maxHp=Math.round(h?165+C*4.2:66+C*2),f.hp=f.maxHp,f.facing=c==="W"?-1:c==="E"||_%2===0?1:-1}}),this.fbState={active:!0,format:"first_to_21",quarter:1,scoreA:0,scoreB:0,possession:"A",down:1,yardsToGo:10,ballOnYard:50,playPhase:"live",phaseBanner:"CENTER SCRAMBLE! • 4-GOAL PLUS ARENA • FIRST TO 21!",clockRemaining:90,isNeutralSite:!0,stadiumName:`${t.toUpperCase()} PLUS ARENA`,chaosScores:e.map(r=>({teamId:r.id,name:r.name,color:r.primaryColor,score:0}))},this.resetBall(this.football,0,0,5.2),W.announceStart("SCRAMBLE!"),this.pushFeed(`🏟️➕ ${t.toUpperCase()}: 4 FULL TEAMS (28 players) scrambling for the center ball! Score in your team's end zone (W:${e[0].id} • E:${e[1].id} • N:${e[2].id} • S:${e[3].id}) — First to 21 pts wins!`,"#FACC15","system")}getPlusCenterSpawnPos(e,t){const n=t<4,a=n?4.4:6.9,s=n?(t-1.5)*1.9:(t-5)*2.3;return e==="W"?{x:a,z:s}:e==="E"?{x:-a,z:s}:e==="N"?{x:s,z:a}:{x:s,z:-a}}resetPlusDivisionCenterScramble(e){this.clearFieldObjects();const t=["W","E","N","S"],n=["QB","RB","WR1","WR2","OL","DL","CB1"];this.chaosTeams.forEach((a,s)=>{const o=t[s%4],l=($t[a.id]??[]).filter(d=>d.isBench);this.units.filter(d=>!d.isSummon&&d.team.id===a.id).forEach((d,u)=>{if(!d.alive&&d.isMini&&l.length>0){const _=this.plusBenchIndices[a.id]??0,b=l[_%l.length];this.plusBenchIndices[a.id]=_+1,d.playerSpec=b,d.playerName=b.name,d.jerseyNumber=b.number,d.playerBio=b.bio,d.label=`${b.name} (#${b.number})`,d.injuries={head:0,arms:0,legs:0},d.lastWearKey="",this.pushFeed(`🔄 SUB: ${b.name} (#${b.number}) enters for ${a.name}!`,a.primaryColor,"system")}const p=this.getPlusCenterSpawnPos(o,u);d.alive=!0,d.hp=d.maxHp,d.shield=0,d.stamina=Math.min(100,Math.max(75,d.stamina+40)),d.stability=100,d.koTimer=0,d.stunTimer=0,d.tumbleTimer=0,d.pileupStackY=0,d.vx=0,d.vz=0,d.y=0,d.vy=0,d.x=p.x,d.z=p.z,d.role=n[u%n.length],d.plusGoalAxis=o,d.facing=o==="W"?-1:o==="E"||u%2===0?1:-1,d.sprite.visible=!0,d.shadow.visible=!0,d.ring.visible=!0,d.sprite.material.opacity=1,d.lastWearKey=""})}),this.fbState.phaseBanner=e,this.resetBall(this.football,0,0,5.2),W.announceStart("SCRAMBLE!")}startGauntletMatch(e,t,n,a,s,o,r){this.clearArena(),this.mode="gauntlet",this.isFootballRules=!1,this.isChaos4Mode=!1,this.isDivisionFourWay=!1,this.roundNumber=n,this.matchTime=0,this.matchActive=!0,this.homeTeam=e[0],this.awayTeam=t[0],this.stadium.paintField(a,s,o,r,!1,e[0].stadiumName),this.stadium.populateCrowd(o,"#FFFFFF",r,"#FACC15",.5),this.spawnSideFormation(e,"A"),this.spawnSideFormation(t,"B");const l=Math.max(11,e.length,t.length),c=Math.max(0,l-e.length),d=Math.max(0,l-t.length);for(let u=0;u<c;u++){const p=e[u%e.length];this.spawnUnit(p,"A","A",-6-Math.random()*13,(Math.random()-.5)*(Ue*1.7),!0,!1,`Mini ${p.name}`)}for(let u=0;u<d;u++){const p=t[u%t.length];this.spawnUnit(p,"B","B",6+Math.random()*13,(Math.random()-.5)*(Ue*1.7),!0,!1,`Mini ${p.name}`)}this.resetBall(this.football,0,0,5.5),W.announceStart("GO!"),this.pushFeed(`KICKOFF! ${a} vs ${s} — Score a TD or KO everyone!`,"#FACC15","system")}startDivisionBrawl(e,t){var a,s,o;this.clearArena(),this.mode="bracket",this.isFootballRules=!1,this.isChaos4Mode=!1,this.isDivisionFourWay=!0,this.roundNumber=1,this.matchTime=0,this.matchActive=!0,this.rumbleRadius=31,this.stadium.paintField(t.slice(0,14),"DIVISION WAR",e[0].primaryColor,((a=e[1])==null?void 0:a.primaryColor)??"#1E293B",!0,t),this.stadium.setRumbleRing(!0,this.rumbleRadius),this.stadium.populateCrowd(e[0].primaryColor,e[1].primaryColor,((s=e[2])==null?void 0:s.primaryColor)??"#FFF",((o=e[3])==null?void 0:o.primaryColor)??"#FACC15",.5);const n=[[-14,-8],[14,-8],[-14,8],[14,8]];e.forEach((r,l)=>{const[c,d]=n[l%4];this.spawnUnit(r,"FFA",r.id,c,d,!1,!1,`${r.city} ${r.name}`);for(let u=0;u<2;u++)this.spawnUnit(r,"FFA",r.id,c+(u===0?-2.2:2.2),d+(u===0?1.8:-1.8),!0,!1,`Mini ${r.name}`)}),this.resetBall(this.football,0,0,6),W.announceStart("FIGHT!"),this.pushFeed(`${t}: 4-Way Division Grudge Match! Last franchise standing advances!`,"#FACC15","system")}startRoyalRumble(e){this.clearArena(),this.mode="rumble",this.isFootballRules=!1,this.isChaos4Mode=!1,this.isDivisionFourWay=!1,this.roundNumber=1,this.matchTime=0,this.matchActive=!0,this.rumbleRadius=31,this.stadium.paintField("ROYAL RUMBLE","32 MASCOTS","#1E293B","#1E293B",!0,"ROYAL RUMBLE ARENA"),this.stadium.setRumbleRing(!0,this.rumbleRadius),e.forEach((t,n)=>{const a=n/e.length*Math.PI*2,s=20+n%2*3.5,o=10.5+n%2*2;this.spawnUnit(t,"FFA",t.id,Math.cos(a)*s,Math.sin(a)*o,!1,!1,`${t.city} ${t.name}`)}),this.resetBall(this.football,0,0,6),W.announceStart("RUMBLE!"),this.pushFeed("32-MASCOT ROYAL RUMBLE! Hold the 3D Golden Football for +45% power!","#EF4444","system")}spawnFootballRoster(e,t){for(let n=0;n<7;n++){const a=e[n%e.length],s=$t[a.id]??[],o=s[n%s.length],r=n===0,l=this.spawnUnit(a,t,t,0,0,!r,!1,o?`${o.name} (#${o.number})`:`${a.name} #${n+1}`,0,o,!0),c=a.stats.CON.value;l.maxHp=Math.round(r?170+c*4.2:64+c*2),l.hp=l.maxHp}}processBenchSubstitutions(e){const t=e==="A"?this.benchPoolA:this.benchPoolB;if(t.length===0)return;const n=this.units.filter(a=>!a.alive&&a.side===e&&a.isMini&&!a.isSummon);for(const a of n){const s=t.shift();if(!s)break;const o=3-(t.length+1),r=this.sidelineActors.find(l=>l.kind==="bench"&&l.side===e&&l.benchIndex===o);r&&(r.sprite.visible=!1),a.playerSpec=s,a.playerName=s.name,a.jerseyNumber=s.number,a.playerBio=s.bio,a.injuries={head:0,arms:0,legs:0},a.lastWearKey="",this.pushFeed(`🔄 BENCH SUB: ${s.name} (#${s.number}) sprints off the ${a.team.id} bench to replace fallen starter!`,"#38BDF8","system")}}setupFootballSnap(e){var L;this.clearFieldObjects(),this.stadium.setPassTarget(!1),this.stadium.clearIntroCamera(),this.stadium.setHalftimeDisco(!1),this.processBenchSubstitutions("A"),this.processBenchSubstitutions("B");const t=this.fbState.possession,n=t==="A"?1:-1,a=Na(this.fbState.ballOnYard),s=Na(this.fbFirstDownYard);this.stadium.setFootballLines(!0,a,s);const o=["QB","RB","WR1","WR2","WR3","OL","OL"],r=["LB","CB1","CB2","S","DL","DL","LB"],l=this.units.filter(A=>!A.isSummon&&A.side===t),c=this.units.filter(A=>!A.isSummon&&A.side!==t),d=(A,H,S,v)=>{A.alive=!0,A.hp=A.maxHp,A.shield=0,A.stamina=Math.min(100,Math.max(68,A.stamina+35)),A.stability=100,A.injuries.legs===1&&Math.random()<.45&&(A.injuries.legs=0),A.injuries.arms===1&&Math.random()<.45&&(A.injuries.arms=0),A.injuries.head===1&&Math.random()<.5&&(A.injuries.head=0),A.tackleAttemptCd=0,A.tumbleTimer=0,A.tumbleAngle=0,A.pileupStackY=0,A.x=Math.max(-Je+1.5,Math.min(Je-1.5,H)),A.z=Math.max(-Ue+1.5,Math.min(Ue-1.5,S)),A.y=0,A.vx=0,A.vy=0,A.vz=0,A.stunTimer=0,A.fearTimer=0,A.confuseTimer=0,A.flippedTimer=0,A.dashTimer=0,A.koTimer=0,A.breakTackleCd=0,A.role=v,A.routePhase=0,A.facing=A.side===t?n:-n,A.sprite.visible=!0,A.shadow.visible=!0,A.ring.visible=!0,A.sprite.material.opacity=1,A.lastWearKey="",this.syncUnitWearTexture(A)},u=[[-n*3.2,0],[-n*4.8,-2.5],[-n*1.1,-9.5],[-n*1.1,9.5],[-n*1.3,4.8],[-n*1,-1.8],[-n*1,1.8]];l.forEach((A,H)=>{const[S,v]=u[H%u.length];d(A,a+S,v,o[H%o.length])});const p=[[n*3.8,0],[n*3.2,-9.5],[n*3.2,9.5],[n*8.5,2],[n*1.3,-2],[n*1.3,2],[n*4.5,5]];c.forEach((A,H)=>{const[S,v]=p[H%p.length];d(A,a+S,v,r[H%r.length])});const _=(t==="A"?this.fbSideATeams[0]:this.fbSideBTeams[0])??((L=l[0])==null?void 0:L.team),b=(_==null?void 0:_.stats.STR.value)??13,x=(_==null?void 0:_.stats.INT.value)??13,h=Math.min(.75,Math.max(.32,.48+(b-x)*.03+(this.fbState.yardsToGo<=5?.14:0))),f=Math.random();this.fbPlayType=f<h*.68?"run_rb":f<h?"run_qb":"pass";const C=l.find(A=>A.role==="RB"),M=l[0],E=this.fbPlayType==="run_rb"&&C?C:M;this.football.active=!0,this.football.inPassFlight=!1,this.football.carrierUid=E?E.uid:null,this.football.x=E?E.x:a,this.football.z=E?E.z:0,this.football.y=1.6,this.football.mesh.visible=!0,this.football.beacon.visible=!0,this.fbState.playPhase="huddle";const B=this.fbPlayType==="pass"?"PASS PLAY":this.fbPlayType==="run_rb"?"POWER RUN":"QB SCRAMBLE";this.fbState.phaseBanner=`${e} • ${B}`,this.fbPhaseTimer=this.fastSimMode?.02:.8,this.fbPlayElapsed=0,W.announceStart(this.fbState.down===1?"HIKE!":"GO!")}spawnSideFormation(e,t){const n=t==="A"?-1:1,a=e.length,s=a>8?3:a>3?2:1,o=Math.ceil(a/s);e.forEach((r,l)=>{const c=Math.floor(l/o),d=l%o,u=n*(5.5+c*5.2+(Math.random()-.5)*1.4),p=Math.min(Ue*1.65,o*3.8),_=o===1?0:-p/2+d/(o-1)*p;this.spawnUnit(r,t,t,u,_,!1,!1,`${r.city} ${r.name}`)})}spawnUnit(e,t,n,a,s,o,r,l,c=0,d,u=!1){const p=this.nextUid++,_=r?1.55:u?o?2.25:2.75:o?1.95:2.95,b=($t[e.id]??[])[0]??{name:e.mascotName,number:12,position:"QB",bio:e.originStory},x=d??b,h=u?yn(e,x,{tired:!1,head:0,arms:0,legs:0,dead:!1}):Ot(e,"normal"),f=new Jt(new en({map:h,transparent:!0,depthWrite:!1}));f.scale.set(_,_,1),f.position.set(a,_*.45,s),this.stadium.entityGroup.add(f);const C=new Ae(Bf,new lt({color:0,transparent:!0,opacity:.36,depthWrite:!1}));C.rotation.x=-Math.PI/2,C.scale.set(_*.36,_*.24,1),C.position.set(a,.03,s),this.stadium.fxGroup.add(C);const M=t==="A"?"#38BDF8":t==="B"?"#F87171":e.primaryColor,E=new Ae(Ia,new lt({color:M,transparent:!0,opacity:o||r?.55:.9,side:dt,depthWrite:!1}));E.rotation.x=-Math.PI/2,E.scale.set(_*.38,_*.38,1),E.position.set(a,.04,s),this.stadium.fxGroup.add(E);const B=new Ae(Fa,new lt({color:e.primaryColor,transparent:!0,opacity:.28,side:dt,depthWrite:!1}));B.rotation.x=-Math.PI/2,B.position.set(a,.05,s),B.visible=!1,this.stadium.fxGroup.add(B);const L=e.stats.CON.value,A=e.stats.STR.value,H=e.stats.DEX.value,S=r?34:o?58:Math.round(150+L*6.5),v=(r?6.2:o?5.9:5.5)+H*.13,P=r?6:o?7:10+A*.52,X=e.movePool&&e.movePool.length>0?e.movePool:e.abilities;let z=[];if(r)z=[];else if(!o)z=x.uniqueMove?[x.uniqueMove,...e.abilities.slice(0,4)]:[...e.abilities];else{const O=X[Math.floor(Math.random()*X.length)],te=X[(Math.floor(Math.random()*X.length)+4)%X.length];z=x.uniqueMove?[x.uniqueMove,O]:O.id===te.id?[O]:[O,te]}const Y=z.map(O=>r?999:o?2.6+Math.random()*Math.max(4.5,O.cooldown):1+Math.random()*Math.min(5.5,O.cooldown)),Z={uid:p,team:e,side:t,faction:n,isMini:o,isSummon:r,useHumanSprite:u,playerSpec:x,label:l,ttl:c,x:a,y:0,z:s,vx:0,vy:0,vz:0,hp:S,maxHp:S,shield:0,baseSpeed:v,baseDamage:P,radius:_*.34,alive:!0,koFade:3.5,kills:0,damageDealt:0,playerName:x.name,jerseyNumber:x.number,playerBio:x.bio,abilities:z,stamina:100,stability:100,injuries:{head:0,arms:0,legs:0},lastWearKey:"",tackleAttemptCd:0,tumbleTimer:0,tumbleAngle:0,pileupStackY:0,role:"NONE",routePhase:0,koTimer:0,breakTackleCd:0,chaosGoalDir:1,attackCd:.4+Math.random()*.5,abilityCds:Y,hitFlash:0,walkPhase:Math.random()*Math.PI*2,facing:t==="B"?-1:1,slowTimer:0,slowMult:1,tintHex:null,buffTimer:0,buffSpeedMult:1,buffDamageMult:1,stunTimer:0,fearTimer:0,confuseTimer:0,flagRooted:!1,tauntUid:null,tauntTimer:0,flippedTimer:0,invertedTimer:0,bigHeadTimer:0,bigHeadIsDebuff:!1,bleedTimer:0,auraAbility:null,auraTimer:0,dashTimer:0,dashVx:0,dashVz:0,dashDamage:0,dashKnockback:0,dashHitUids:new Set,backfireTimer:0,backfireAbility:null,calloutText:"",calloutTimer:0,calloutColor:e.primaryColor,sprite:f,shadow:C,ring:E,auraMesh:B};return this.units.push(Z),Z}syncUnitWearTexture(e){if(!e.useHumanSprite||this.fastSimMode)return;const t=e.stamina<38,n=!e.alive||e.koTimer>0,a=`${e.playerName}_${t?1:0}_${e.injuries.head}_${e.injuries.arms}_${e.injuries.legs}_${n?1:0}`;if(a===e.lastWearKey)return;e.lastWearKey=a;const s=e.sprite.material;s.map=yn(e.team,e.playerSpec,{tired:t,head:e.injuries.head,arms:e.injuries.arms,legs:e.injuries.legs,dead:n}),s.needsUpdate=!0}resetBall(e,t,n,a=4){e.active=!0,e.inPassFlight=!1,e.x=t,e.y=1.4,e.z=n,e.vx=0,e.vy=a,e.vz=0,e.carrierUid=null,e.pickupLockTimer=.25,e.mesh.visible=!0,e.beacon.visible=!0}update(e){if(this.fastSimMode||(W.currentSpeed=this.speedMultiplier,!this.matchActive||this.paused))return;const t=Math.min(e,.05)*this.speedMultiplier,n=1/50,a=24;let s=t,o=0;for(;s>1e-4&&o<a&&this.matchActive;){const r=Math.min(n,s);s-=r,o++,this.stepSimulation(r)}}async runFastMatchAsync(e,t){this.fastSimMode=!0,this.fastSimCapturedResult=null,W.silentSim=!0,this.paused=!1;try{e();const n=1/50,a=24e3;let s=0;for(;this.matchActive&&!this.fastSimCapturedResult&&s<a;){const o=performance.now();for(;this.matchActive&&!this.fastSimCapturedResult&&s<a&&performance.now()-o<22;)this.stepSimulation(n),s++;t==null||t(),this.matchActive&&!this.fastSimCapturedResult&&await new Promise(r=>requestAnimationFrame(()=>r()))}if(!this.fastSimCapturedResult)if(this.isChaos4Mode&&this.fbState.chaosScores){const o=[...this.fbState.chaosScores].sort((l,c)=>c.score-l.score),r=this.chaosTeams.find(l=>l.id===o[0].teamId)??this.chaosTeams[0];this.finishChaos4(r,this.formatChaosScoreSummary())}else if(this.isFootballRules)this.fbState.scoreA===this.fbState.scoreB&&(Math.random()<.5?this.fbState.scoreA+=3:this.fbState.scoreB+=3),this.finishFootballGame();else{const o=this.units.filter(l=>l.alive&&!l.isSummon&&l.side==="A").reduce((l,c)=>l+c.hp,0),r=this.units.filter(l=>l.alive&&!l.isSummon&&l.side==="B").reduce((l,c)=>l+c.hp,0);this.finishGauntlet(o>=r?"A":"B","OVERTIME")}return this.fastSimCapturedResult}finally{this.fastSimMode=!1,this.fastSimCapturedResult=null,W.silentSim=!1,this.paused=!0,this.clearArena()}}emitMatchEnd(e){if(this.fastSimMode){this.fastSimCapturedResult=e;return}this.callbacks.onMatchEnd(e)}formatChaosScoreSummary(){return!this.fbState.chaosScores||this.fbState.chaosScores.length===0?"":[...this.fbState.chaosScores].sort((e,t)=>t.score-e.score).map(e=>`${e.teamId} ${e.score}`).join(" • ")}stepSimulation(e){var t,n;if(this.matchTime+=e,this.activeChant&&(this.activeChant.timer-=e,this.activeChant.timer<=0&&(this.activeChant=null)),this.globalWeatherTimer>0&&(this.globalWeatherTimer-=e,this.globalWeatherTimer<=0&&(this.globalWeatherSlow=1,this.globalWeatherCasterFaction=null)),this.isFootballRules&&this.fbState.playPhase==="live"&&this.homeTeam&&(this.chantAutoTimer-=e,this.chantAutoTimer<=0)){this.chantAutoTimer=14+Math.random()*8;const a=Math.random()<this.homeTeam.homeFanRatio?this.homeTeam:this.awayTeam??this.homeTeam;W.announceTeamChant(a.easyChant),this.stadium.triggerCrowdHype(1.8),this.pushFeed(`📣 CROWD CHANT: "${a.easyChant.toUpperCase()}"`,a.primaryColor,"chant")}if(this.updateSidelineActors(e),(this.mode==="rumble"||this.isDivisionFourWay)&&(this.rumbleRadius=Math.max(5.5,31-this.matchTime*.42),this.stadium.setRumbleRing(!0,this.rumbleRadius)),this.isChaos4Mode){if(this.isPlusDivisionMode&&this.plusResetTimer>0){if(this.plusResetTimer-=e,this.syncSpriteTransformsOnly(e),this.plusResetTimer<=0){const a=this.fbState.clockRemaining<=0;this.resetPlusDivisionCenterScramble(a?"⚡ SUDDEN DEATH OT — NEXT TD WINS!":"CENTER SCRAMBLE! • 4-GOAL PLUS ARENA")}return}if(this.fbState.clockRemaining=Math.max(0,this.fbState.clockRemaining-e),this.fbState.clockRemaining<=0&&this.fbState.chaosScores){const a=[...this.fbState.chaosScores].sort((s,o)=>o.score-s.score);if(this.isPlusDivisionMode&&a.length>=2&&a[0].score===a[1].score)this.fbState.phaseBanner="⚡ SUDDEN DEATH OT — NEXT TD WINS!";else{const s=this.chaosTeams.find(o=>o.id===a[0].teamId)??this.chaosTeams[0];this.finishChaos4(s,this.formatChaosScoreSummary());return}}}if(this.isFootballRules){if(this.fbState.playPhase==="intro_home"){this.fbPhaseTimer-=e,this.syncSpriteTransformsOnly(e),this.fbPhaseTimer<=0&&(this.fbState.playPhase="intro_away",this.fbPhaseTimer=4.2,this.fbState.phaseBanner=`AWAY: ${(t=this.awayTeam)==null?void 0:t.city.toUpperCase()} ${(n=this.awayTeam)==null?void 0:n.name.toUpperCase()}`,this.stadium.setIntroCamera(new xe(2,7.5,13.5),new xe(11,1.4,0)),this.awayTeam&&W.announceTeamChant(this.awayTeam.easyChant));return}if(this.fbState.playPhase==="intro_away"){this.fbPhaseTimer-=e,this.syncSpriteTransformsOnly(e),this.fbPhaseTimer<=0&&this.skipIntro();return}if(this.fbState.playPhase==="halftime"){this.fbPhaseTimer-=e,this.halftimeBeatTimer-=e,this.halftimeBeatTimer<=0&&(this.halftimeBeatTimer=.28,W.playHalftimeBeat(this.halftimeStep++)),this.fbPhaseTimer<=0&&this.endHalftimeShow();return}if(this.fbState.playPhase==="huddle"){this.fbPhaseTimer-=e,this.fbPhaseTimer<=0&&(this.fbState.playPhase="live",this.fbState.phaseBanner="",W.ability("boing")),this.syncSpriteTransformsOnly(e),this.updateSingleFootball(this.football,e),this.updateCameraFocus();return}if(this.fbState.playPhase==="dead"){this.fbPhaseTimer-=e;for(const o of this.units){if(!o.alive)continue;(o.y>0||o.vy!==0)&&(o.x+=o.vx*e,o.z+=o.vz*e,o.y+=o.vy*e,o.vy-=26*e,o.y<0&&(o.y=0,o.vy=0,o.vx*=.35,o.vz*=.35));const r=o.useHumanSprite?o.isMini?2.25:2.75:2.95;o.sprite.position.set(o.x,o.y+o.pileupStackY+r*.42,o.z),o.tumbleTimer>0&&(o.sprite.material.rotation=o.tumbleAngle),o.shadow.position.set(o.x,.03,o.z)}this.updateGoreParticles(e),this.updateBursts(e),this.fbPhaseTimer<=0&&this.checkFootballGameEndOrQuarter()==="continue"&&this.setupFootballSnap(this.formatDownBanner());return}this.fbPlayElapsed+=e,this.fbState.clockRemaining=Math.max(0,this.fbState.clockRemaining-e);const a=this.football.carrierUid!==null&&this.units.some(o=>o.uid===this.football.carrierUid&&o.alive&&o.koTimer<=0),s=!this.football.inPassFlight&&!a&&this.fbPlayElapsed>2.2;if(this.fbPlayElapsed>13||this.fbState.clockRemaining<=0&&s){W.playDeadTone(),this.advanceFootballDown(this.fbState.clockRemaining<=0?"END OF QUARTER!":"PLAY WHISTLED DEAD!");return}}for(const a of this.units){if(!a.alive){this.updateDeadUnit(a,e);continue}this.updateAliveUnit(a,e)}this.resolveUnitSeparation(e),this.updateProjectiles(e),this.updateGoreParticles(e),this.updateHazards(e),this.updateFieldAlteringEffects(e),this.updateBursts(e),this.updateSingleFootball(this.football,e);for(const a of this.extraBalls)this.updateSingleFootball(a,e);this.updateCameraFocus(),this.checkWinConditions()}updateSidelineActors(e){const t=this.isFootballRules&&this.fbState.playPhase==="halftime",n=this.matchTime;for(const a of this.sidelineActors)if(a.calloutTimer>0&&(a.calloutTimer-=e),!!a.sprite.visible){if(t&&(a.kind==="mascot"||a.kind==="cheerleader")){const s=this.sidelineActors.indexOf(a),o=n*(a.kind==="mascot"?2.4:-1.8)+s*.9,r=a.kind==="mascot"?2.4:5.4,l=Math.cos(o)*r,c=Math.sin(o)*r;a.x+=(l-a.x)*Math.min(1,e*4),a.z+=(c-a.z)*Math.min(1,e*4);const d=Math.abs(Math.sin(n*11+a.phase))*2.2,u=a.kind==="mascot"?3.5:2.3,p=Math.sin(n*4.5+s)>.65?-1:1;a.sprite.scale.set(u*(Math.cos(n*7+s)>=0?1:-1),u*p,1),a.sprite.position.set(a.x,u*.45+d,a.z),a.sprite.material.rotation=Math.sin(n*15+a.phase)*.75;continue}if(a.x+=(a.homeX-a.x)*Math.min(1,e*5),a.z+=(a.homeZ-a.z)*Math.min(1,e*5),a.kind==="ref"){if(this.isPlusDivisionMode){const o=ii(this.football.x*.45,this.football.z*.45,2.5,11);a.x+=(o.x-a.x)*Math.min(1,e*2.5),a.z+=(o.z-a.z)*Math.min(1,e*2.5)}else{const o=Math.max(-20,Math.min(20,this.football.x*.75));a.x+=(o-a.x)*Math.min(1,e*2.5),a.z=-Ue+1.2}const s=Math.abs(Math.sin(n*8))*.25;a.sprite.position.set(a.x,1.15+s,a.z),a.sprite.material.rotation=Math.sin(n*6)*.08}else if(a.kind==="mascot"||a.kind==="cheerleader"){const s=Math.abs(Math.sin(n*7+a.phase))*(a.kind==="mascot"?.55:.4),o=a.kind==="mascot"?3.3:2.1;a.sprite.scale.set(o,o,1),a.sprite.position.set(a.x,o*.45+s,a.z),a.sprite.material.rotation=Math.sin(n*8+a.phase)*.16}else{const s=a.kind==="coach"?Math.sin(n*2.2+a.phase)*1.4:0,o=a.kind==="coach"?2.3:2;a.sprite.position.set(a.x+s,o*.45,a.z),a.sprite.material.rotation=a.kind==="coach"?Math.sin(n*9)*.06:0}}}startHalftimeShow(){for(const e of this.units)e.injuries={head:0,arms:0,legs:0},e.stamina=100,e.lastWearKey="",this.syncUnitWearTexture(e);if(this.fastSimMode){this.endHalftimeShow();return}this.fbState.playPhase="halftime",this.fbState.phaseBanner="🕺 WEIRD HALFTIME SHOW — LIVE AT MIDFIELD! 🪩",this.fbPhaseTimer=this.speedMultiplier>=5?1.8:6.2,this.halftimeStep=0,this.halftimeBeatTimer=0,this.stadium.setHalftimeDisco(!0),this.stadium.triggerCrowdHype(6.2),W.speakTone("HALFTIME SHOW! WATCH THESE MASCOTS FLAIL!","wacky","high"),this.pushFeed("🪩 WEIRD HALFTIME SHOW! Mascots & cheerleaders storm midfield under disco lights!","#EC4899","chant")}endHalftimeShow(){this.stadium.setHalftimeDisco(!1),this.fbState.quarter=3,this.fbState.clockRemaining=32;const e=this.fbInitialPossession==="A"?"B":"A";this.fbState.possession=e,this.fbState.down=1,this.fbState.ballOnYard=e==="A"?25:75,this.fbFirstDownYard=e==="A"?35:65,this.fbState.yardsToGo=10,this.pushFeed("🏈 SECOND HALF KICKOFF! Q3 begins with possession flip!","#FACC15","system"),this.setupFootballSnap("Q3 • 1ST & 10")}syncSpriteTransformsOnly(e){for(const t of this.units){if(!t.alive)continue;const n=t.useHumanSprite?t.isMini?2.25:2.75:t.isSummon?1.55:t.isMini?1.95:2.95;t.sprite.scale.set(n*(t.facing<0?-1:1),n,1),t.sprite.position.set(t.x,n*.44,t.z),t.shadow.position.set(t.x,.03,t.z),t.ring.position.set(t.x,.04,t.z),t.calloutTimer>0&&(t.calloutTimer-=e)}}updateDeadUnit(e,t){(e.y>0||e.vy!==0)&&(e.x+=e.vx*t,e.z+=e.vz*t,e.y+=e.vy*t,e.vy-=26*t,e.y<0&&(e.y=0,e.vy=0,e.vx*=.4,e.vz*=.4)),e.koFade-=t;const n=e.sprite.material;n.opacity=Math.max(0,Math.min(.85,e.koFade*.45)),e.sprite.position.set(e.x,e.y+.65,e.z),e.shadow.position.set(e.x,.03,e.z),e.ring.visible=!1,e.auraMesh.visible=!1,e.koFade<=0&&(e.sprite.visible=!1,e.shadow.visible=!1),e.calloutTimer>0&&(e.calloutTimer-=t)}updateAliveUnit(e,t){if(e.isSummon&&(e.ttl-=t,e.ttl<=0)){this.killUnit(e,null,"expired");return}if((this.mode==="rumble"||this.isDivisionFourWay)&&Math.hypot(e.x,e.z)>this.rumbleRadius&&(this.applyDamage(e,18*t,null,!1),!e.alive))return;if(e.attackCd>0&&(e.attackCd-=t),e.hitFlash>0&&(e.hitFlash-=t),e.calloutTimer>0&&(e.calloutTimer-=t),e.breakTackleCd>0&&(e.breakTackleCd-=t),e.tackleAttemptCd>0&&(e.tackleAttemptCd-=t),e.tumbleTimer>0&&(e.tumbleTimer-=t,e.tumbleTimer<=0&&(e.tumbleAngle=0,e.pileupStackY=0)),e.stability<100&&e.tumbleTimer<=0&&(e.stability=Math.min(100,e.stability+7.5*t)),e.koTimer>0){if(e.koTimer-=t,e.x+=e.vx*t,e.z+=e.vz*t,e.vx*=Math.pow(.08,t),e.vz*=Math.pow(.08,t),(e.y>0||e.vy!==0)&&(e.y+=e.vy*t,e.vy-=28*t,e.y<0&&(e.y=0,e.vy=0)),e.sprite.position.set(e.x,e.y+1,e.z),e.sprite.material.rotation=Math.sin(this.matchTime*18)*.35,e.shadow.position.set(e.x,.03,e.z),e.ring.position.set(e.x,.04,e.z),e.koTimer<=0){if(e.hp=Math.round(e.maxHp*.6),e.vy=4.5,e.lastWearKey="",this.syncUnitWearTexture(e),!e.useHumanSprite){const f=e.sprite.material;f.map=Ot(e.team,"normal"),f.needsUpdate=!0}this.setCallout(e,"I'M BACK!! 💪","#22C55E")}return}if(e.slowTimer>0&&(e.slowTimer-=t,e.slowTimer<=0&&(e.slowMult=1,e.tintHex=null)),e.buffTimer>0&&(e.buffTimer-=t,e.buffTimer<=0&&(e.buffSpeedMult=1,e.buffDamageMult=1)),e.stunTimer>0&&(e.stunTimer-=t,e.stunTimer<=0&&(e.flagRooted=!1)),e.fearTimer>0&&(e.fearTimer-=t),e.confuseTimer>0&&(e.confuseTimer-=t),e.flippedTimer>0&&(e.flippedTimer-=t),e.invertedTimer>0&&(e.invertedTimer-=t),e.bigHeadTimer>0&&(e.bigHeadTimer-=t),e.bleedTimer>0&&(e.bleedTimer-=t),e.tauntTimer>0&&(e.tauntTimer-=t,e.tauntTimer<=0&&(e.tauntUid=null)),e.backfireTimer>0&&(e.backfireTimer-=t,e.backfireTimer<=0&&e.backfireAbility)){const f=e.backfireAbility;e.backfireAbility=null,e.stunTimer=Math.max(e.stunTimer,2.2),e.flippedTimer=Math.max(e.flippedTimer,2),e.buffTimer=0,e.buffSpeedMult=1,e.buffDamageMult=1,this.applyDamage(e,18,null,!1),this.setCallout(e,"CHOKED IT!! 😭","#EF4444"),W.sadTrombone(),this.pushFeed(`${e.team.name}'s "${f.name}" hilariously backfired!`,"#F87171","fumble")}if(e.auraTimer>0&&e.auraAbility){e.auraTimer-=t;const f=e.auraAbility.radius??5;e.auraMesh.visible=!0;const C=1+Math.sin(this.matchTime*7)*.08;e.auraMesh.scale.set(f*C,f*C,1),e.auraMesh.material.color.set(e.auraAbility.tintColor??e.team.primaryColor);for(const M of this.units)!M.alive||!this.isEnemy(e,M)||Math.hypot(M.x-e.x,M.z-e.z)<=f&&(M.slowTimer=Math.max(M.slowTimer,.45),M.slowMult=Math.min(M.slowMult,e.auraAbility.speedMult??.52),M.tintHex=e.auraAbility.tintColor??"#3B82F6",M.stamina=Math.max(0,M.stamina-9*t),this.isFootballRules||this.applyDamage(M,5*t,e,!1));e.auraTimer<=0&&(e.auraAbility=null,e.auraMesh.visible=!1)}else e.auraMesh.visible=!1;if(!e.isSummon&&e.abilityCds.length>0){const f=1+(e.team.stats.CHAOS.value-12)*.025;for(let C=0;C<e.abilityCds.length;C++)e.abilityCds[C]>0&&(e.abilityCds[C]=Math.max(0,e.abilityCds[C]-t*f))}let n=0,a=0;if(e.dashTimer>0){e.dashTimer-=t,e.x+=e.dashVx*t,e.z+=e.dashVz*t;for(const f of this.units){if(!f.alive||!this.isEnemy(e,f)||e.dashHitUids.has(f.uid))continue;const C=Math.hypot(f.x-e.x,f.z-e.z);if(C<e.radius+f.radius+.85){e.dashHitUids.add(f.uid);const M=(f.x-e.x)/(C||1),E=(f.z-e.z)/(C||1);if(f.vx+=M*e.dashKnockback,f.vz+=E*e.dashKnockback,f.vy=Math.max(f.vy,6.2),f.stunTimer=Math.max(f.stunTimer,.8),this.applyLimbTrauma(f,.4),this.applyDamage(f,e.dashDamage*e.buffDamageMult,e,!0),W.tackle(),this.stadium.addShake(.32),this.football.carrierUid===f.uid)if(this.isFootballRules){this.attemptFootballTackle(f,e);return}else this.fumbleBall(this.football,f)}}}else if(e.stunTimer<=0){if(e.uid===this.controlledUid){const O=this.getPlayerMoveVector();n=O.x,a=O.z}else if(this.isFootballRules){const O=this.computeFootballAi(e,t);n=O.mx,a=O.mz}else if(this.isChaos4Mode){const O=this.computeChaos4Ai(e);n=O.mx,a=O.mz}else{const O=this.computeBrawlAi(e);n=O.mx,a=O.mz}if(e.confuseTimer>0||e.injuries.head>=2&&Math.sin(this.matchTime*3+e.uid)>.65){const O=n;n=-a,a=O}e.flippedTimer>0&&(n=-n,a=-a);let f=1;this.globalWeatherTimer>0&&e.faction!==this.globalWeatherCasterFaction&&(f=e.team.stats.CON.value>=17?.88:this.globalWeatherSlow);let C=1,M=1;if(this.isFootballRules&&!this.fbState.isNeutralSite&&this.homeTeam){const O=this.homeTeam.homeModifier;e.side==="A"?C=O.homeSpeedMult:(C=O.awaySpeedMult,M=O.awayStaminaDrainMult)}const E=e.invertedTimer>0?.48:1,B=e.bigHeadTimer>0&&e.bigHeadIsDebuff?.56:1,A=this.isFootballRules&&e.side!==this.fbState.possession&&this.football.carrierUid!==e.uid?.78:1,H=1+(e.team.stats.CHA.value-12)*.012,S=e.injuries.legs===2?.68:e.injuries.legs===1?.84:1,v=Math.hypot(n,a)>.2,P=this.isCarryingAnyBall(e.uid);if(v){const O=(P?7.5:4.2)*M;e.stamina=Math.max(0,e.stamina-O*t)}else e.stamina=Math.min(100,e.stamina+12*t);const X=.74+.26*(e.stamina/100),z=e.tumbleTimer>0?.35:1,Y=P?this.mode==="rumble"?1.25:1.08:1,Z=e.baseSpeed*e.slowMult*e.buffSpeedMult*f*C*E*B*A*H*S*X*z*Y;e.x+=n*Z*t,e.z+=a*Z*t,Math.abs(n)>.1&&(e.facing=n>0?1:-1)}if(e.x+=e.vx*t,e.z+=e.vz*t,e.vx*=Math.pow(.06,t),e.vz*=Math.pow(.06,t),(e.y>0||e.vy!==0)&&(e.y+=e.vy*t,e.vy-=28*t,e.y<0&&(e.y=0,e.vy=0)),this.isPlusDivisionMode){const f=ii(e.x,e.z,.75,_t);e.x=f.x,e.z=f.z}else e.x=Math.max(-Je+.8,Math.min(Je-.8,e.x)),e.z=Math.max(-Ue+.8,Math.min(Ue-.8,e.z));this.syncUnitWearTexture(e);const s=Math.hypot(n,a)>.15&&e.stunTimer<=0;s&&(e.walkPhase+=t*(e.injuries.legs>0?9:13)*e.slowMult*e.buffSpeedMult);const o=s?Math.abs(Math.sin(e.walkPhase))*(e.injuries.legs>0?.2:.45):0,r=e.injuries.legs>0&&s?Math.sin(e.walkPhase)*.24:0,l=e.isSummon?1.55:e.useHumanSprite?e.isMini?2.25:2.75:e.isMini?1.95:2.95,c=e.buffTimer>0?1.18:1,d=e.bigHeadTimer>0?1.92:1,u=l*c*d*(e.facing<0?-1:1),p=l*c*d*(e.flippedTimer>0?-1:1);e.sprite.scale.set(u,p,1),e.sprite.position.set(e.x,e.y+o+e.pileupStackY+Math.abs(p)*.44,e.z),e.sprite.material.rotation=e.tumbleTimer>0?e.tumbleAngle:e.flippedTimer>0?Math.sin(this.matchTime*16)*.28:r!==0?r:s?Math.sin(e.walkPhase)*.09:e.stunTimer>0||e.injuries.head>=2?Math.sin(this.matchTime*18)*.18:0;const _=e.sprite.material;e.hitFlash>0||e.bleedTimer>0?_.color.set("#EF4444").lerp(new Ne("#FFFFFF"),e.hitFlash>0?.1:.35):e.invertedTimer>0?_.color.set("#E879F9"):e.tintHex&&e.slowTimer>0?_.color.set(e.tintHex).lerp(new Ne("#FFFFFF"),.25):e.bigHeadTimer>0?_.color.set("#FEF08A"):e.buffTimer>0?_.color.set("#FFF3B0"):e.stunTimer>0?_.color.set("#CBD5E1"):_.color.set("#FFFFFF");const b=Math.abs(p);e.shadow.position.set(e.x,.03,e.z);const x=Math.max(.4,1-(e.y+o)*.12);e.shadow.scale.set(b*.36*x,b*.22*x,1),e.ring.position.set(e.x,.04,e.z);const h=e.ring.material;e.uid===this.controlledUid?(h.color.set("#22C55E"),e.ring.scale.set(b*.48,b*.48,1)):e.team.id===this.favoriteTeamId&&!e.isMini&&!e.isSummon?(h.color.set("#FACC15"),e.ring.scale.set(b*.45,b*.45,1)):e.shield>0?(h.color.set("#38BDF8"),e.ring.scale.set(b*.44,b*.44,1)):(h.color.set(e.side==="A"?"#38BDF8":e.side==="B"?"#F87171":e.team.primaryColor),e.ring.scale.set(b*.38,b*.38,1)),e.auraMesh.position.set(e.x,.05,e.z)}applyLimbTrauma(e,t=.55){if(!e.alive||Math.random()>t)return;const n=Math.random();if(n<.36){if(e.injuries.legs=Math.min(2,e.injuries.legs+1),e.injuries.legs===2){const a=["MY ACL LEFT THE CHAT!! 🦵🩹","BRO STOLE MY KNEECAPS!! 🦵","RUNNING ON PURE VIBES!! 🩹","COOKED MY HAMMY FR!! 🦵"];this.setCallout(e,a[Math.floor(Math.random()*a.length)],"#EF4444"),this.pushFeed(`🦵 ${e.playerName} suffered a catastrophic leg fold — visibly limping on 1 HP!`,"#F87171","injury")}}else if(n<.72){if(e.injuries.arms=Math.min(2,e.injuries.arms+1),e.injuries.arms===2){const a=["BUTTERFINGERS MAXED OUT!! 🧈","NO GRIP JUST PRAYERS!! 🩹","ARMS MADE OF NOODLES!! 🍜"];this.setCallout(e,a[Math.floor(Math.random()*a.length)],"#F59E0B"),this.pushFeed(`💪 ${e.playerName}'s arms are cooked — zero ball security, pure butterfingers!`,"#F59E0B","injury")}}else if(e.injuries.head=Math.min(2,e.injuries.head+1),e.injuries.head===2){const a=["WHAT YEAR IS IT?! 💫","AM I ON THE JETS?! 💫","WHO IS OUR QB?! 💫","MY BRAIN JUST BUFFED OUT!! 🧠","SEEING SHADOW DEMONS RN 💫","CHAT IS THIS REAL?! 💫","I HEAR COLORS BRO!! 🌈💫"];this.setCallout(e,a[Math.floor(Math.random()*a.length)],"#FACC15"),this.pushFeed(`🧠 ${e.playerName} took CRITICAL HEAD TRAUMA — factory reset to 2011!`,"#FACC15","injury")}this.syncUnitWearTexture(e)}runBlindRefPenaltyCheck(e,t){if(!this.isFootballRules||this.fbState.playPhase!=="live")return;const n=this.sidelineActors.find(a=>a.kind==="ref");if(Math.random()<.52){W.announcePenalty(t),n&&(n.calloutText=`🚩 ${t}!`,n.calloutTimer=2.8),this.spawnBurstRing(e.x,e.z,4.5,"#FFE600"),this.pushFeed(`🚩 FLAG ON ${e.playerName} (${e.team.id})! ${t}!`,"#FFE600","penalty");const a=this.fbState.possession,s=e.side!==a,o=a==="A"?1:-1,r=s?15*o:-15*o;this.fbState.ballOnYard=Math.max(2,Math.min(98,this.fbState.ballOnYard+r)),s?(this.fbState.down=1,this.fbFirstDownYard=a==="A"?Math.min(100,this.fbState.ballOnYard+10):Math.max(0,this.fbState.ballOnYard-10),this.fbState.yardsToGo=Math.max(1,Math.abs(this.fbFirstDownYard-this.fbState.ballOnYard))):this.fbState.yardsToGo=Math.max(1,Math.abs(this.fbFirstDownYard-this.fbState.ballOnYard)),this.enterFootballDeadPhase(`🚩 PENALTY ON ${e.team.id}: ${t}`)}else{if(W.announceBlindRef(),n){const a=["LOOKED CLEAN TO ME! 🕶️","I WAS CHECKING MY PARLAY! 📱🕶️","NO FLAG, PLAY ON BRO! 🕶️","MY GLASSES ARE FOGGED UP! 🕶️","TOTALLY LEGAL HIT (I AM BLIND)! 🕶️"];n.calloutText=a[Math.floor(Math.random()*a.length)],n.calloutTimer=2.6}this.pushFeed(`🕶️ BLIND REF MISSED IT! ${e.playerName} committed literal crimes (${t}) and walked!`,"#94A3B8","penalty")}}computeChaos4Ai(e){if(!e.isSummon&&e.abilities.length>0&&this.findNearestEnemy(e,11)){for(let r=0;r<e.abilityCds.length;r++)if(e.abilityCds[r]<=0){this.tryCastAbility(e,r);break}}if(this.isPlusDivisionMode)return this.computePlusDivisionAi(e);if(this.isCarryingAnyBall(e.uid)){const r=(e.chaosGoalDir>0?nt+3:-nt-3)-e.x;let l=-e.z*.2;const c=this.findNearestEnemy(e,4.8);c&&(l+=(e.z>=c.z?1:-1)*7);const d=Math.hypot(r,l)||1;return{mx:r/d,mz:l/d}}const t=[this.football,...this.extraBalls].filter(o=>o.active);let n=null,a=999;for(const o of t){const r=Math.hypot(o.x-e.x,o.z-e.z);r<a&&(a=r,n=o)}if(n){if(n.carrierUid===null){const r=a||1;return{mx:(n.x-e.x)/r,mz:(n.z-e.z)/r}}const o=this.units.find(r=>r.uid===n.carrierUid&&r.alive);if(o&&this.isEnemy(e,o))return this.moveAndAttackTarget(e,o)}const s=this.findNearestEnemy(e,999);return s?this.moveAndAttackTarget(e,s):{mx:0,mz:0}}steerPlusToward(e,t,n){const a=_n-1.4,s=Math.abs(e.x)>a,o=Math.abs(e.z)>a,r=Math.abs(t)>a,l=Math.abs(n)>a;let c=t,d=n;(s&&l||o&&r)&&(c=0,d=0);const u=c-e.x,p=d-e.z,_=Math.hypot(u,p)||1;return{mx:u/_,mz:p/_}}getPlusGoalPoint(e){return e==="W"?{x:-Dt-3,z:0}:e==="E"?{x:Dt+3,z:0}:e==="N"?{x:0,z:-Dt-3}:{x:0,z:Dt+3}}computePlusDivisionAi(e){const t=this.football,n=this.getPlusGoalPoint(e.plusGoalAxis);if(t.carrierUid===e.uid){const c=this.steerPlusToward(e,n.x,n.z);let d=c.mx,u=c.mz;const p=this.findNearestEnemy(e,4.6);p&&(e.plusGoalAxis==="W"||e.plusGoalAxis==="E"?u+=(e.z>=p.z?1:-1)*.65:d+=(e.x>=p.x?1:-1)*.65);const _=Math.hypot(d,u)||1;return{mx:d/_,mz:u/_}}if(t.carrierUid===null)return this.steerPlusToward(e,t.x,t.z);const a=this.units.find(c=>c.uid===t.carrierUid&&c.alive);if(!a)return this.steerPlusToward(e,0,0);if(!this.isEnemy(e,a)){const c=this.findNearestEnemy(a,6.5);if(c&&Math.hypot(c.x-e.x,c.z-e.z)<9)return this.moveAndAttackTarget(e,c);const d=a.x*.55+n.x*.45,u=a.z*.55+n.z*.45;return this.steerPlusToward(e,d,u)}if(Math.hypot(a.x-e.x,a.z-e.z)<3.2)return this.moveAndAttackTarget(e,a);const o=this.getPlusGoalPoint(a.plusGoalAxis),r=a.x+(o.x-a.x)*.18,l=a.z+(o.z-a.z)*.18;return this.steerPlusToward(e,r,l)}computeFootballAi(e,t){const n=this.fbState.possession,a=e.side===n,s=n==="A"?1:-1;if(!e.isSummon&&e.abilities.length>0&&this.fbPlayElapsed>(e.isMini?1.4:.55)){const r=e.team.stats.INT.value,l=this.football.carrierUid?this.units.find(u=>u.uid===this.football.carrierUid&&u.alive):null,c=this.units.filter(u=>u.alive&&this.isEnemy(e,u)&&Math.hypot(u.x-e.x,u.z-e.z)<12);if(r>=14?l&&this.isEnemy(e,l)&&Math.hypot(l.x-e.x,l.z-e.z)<11||c.length>=2:c.length>=1){for(let u=0;u<e.abilityCds.length;u++)if(e.abilityCds[u]<=0){this.tryCastAbility(e,u);break}}}if(e.fearTimer>0){const r=this.findNearestEnemy(e,14);if(r){const l=Math.hypot(e.x-r.x,e.z-r.z)||1;return{mx:(e.x-r.x)/l,mz:(e.z-r.z)/l}}}if(this.football.inPassFlight){const r=Math.hypot(this.football.passTargetX-e.x,this.football.passTargetZ-e.z);if(r<18&&(e.role.startsWith("WR")||e.role.startsWith("CB")||e.role==="S"||e.role==="RB")){const l=r||1;return{mx:(this.football.passTargetX-e.x)/l,mz:(this.football.passTargetZ-e.z)/l}}}if(this.football.carrierUid===e.uid){if(a&&e.role==="QB"&&this.fbPlayType==="pass"&&this.fbPlayElapsed<2.2){const b=this.findNearestEnemy(e,4.2),x=this.findBestFootballReceiver(e);if(x&&(this.fbPlayElapsed>.95||b))return this.launchFootballPass(e,x),{mx:0,mz:0};if(b){const h=Math.hypot(e.x-b.x,e.z-b.z)||1;return{mx:(e.x-b.x)/h*.7,mz:(e.z-b.z)/h*.9}}return{mx:-s*.2,mz:Math.sin(this.matchTime*3)*.3}}const c=((e.side==="A"?1:-1)>0?nt+3:-nt-3)-e.x;let d=-e.z*.14;const u=.75+e.team.stats.DEX.value*.04,p=this.findNearestEnemy(e,5.2);p&&(d+=(e.z>=p.z?1:-1)*7.2*u);const _=Math.hypot(c,d)||1;return{mx:c/_,mz:d/_}}const o=this.football.carrierUid?this.units.find(r=>r.uid===this.football.carrierUid&&r.alive):null;if(o&&o.side!==e.side){if(!a&&this.fbPlayType==="pass"&&o.role==="QB"&&this.fbPlayElapsed<2.1&&(e.role==="CB1"||e.role==="CB2"||e.role==="S")){const d=e.role==="CB1"?"WR1":e.role==="CB2"?"WR2":"WR3",u=this.units.find(p=>p.alive&&p.side===n&&p.role===d);if(u){const p=u.x+s*3.4-e.x,_=u.z-e.z,b=Math.hypot(p,_)||1;return{mx:p/b,mz:_/b}}}const r=o.x-e.x,l=o.z-e.z,c=Math.hypot(r,l)||1;return c<=e.radius+o.radius+.85?(this.attemptFootballTackle(o,e),{mx:0,mz:0}):{mx:r/c,mz:l/c}}if(a){if(e.routePhase+=t,this.fbPlayType!=="pass"||o&&o.role!=="QB"){const l=this.findNearestEnemy(e,14);if(l){const c=l.x-e.x,d=l.z-e.z,u=Math.hypot(c,d)||1;return u<e.radius+l.radius+.65?(l.vx+=c/u*6.5,l.vz+=d/u*6.5,l.stunTimer=Math.max(l.stunTimer,.35),{mx:s*.4,mz:0}):{mx:c/u,mz:d/u}}return{mx:s,mz:0}}if(e.role==="WR1")return{mx:s,mz:e.routePhase>1?.5:0};if(e.role==="WR2")return{mx:s,mz:e.routePhase>.8?-.6:0};if(e.role==="WR3")return{mx:s*.95,mz:e.routePhase<.9?.5:-.25};if(e.role==="RB")return{mx:s*.85,mz:e.routePhase<.75?-.65:.1};const r=this.findNearestEnemy(e,14);if(r){const l=r.x-e.x,c=r.z-e.z,d=Math.hypot(l,c)||1;return d<e.radius+r.radius+.6?(r.vx-=l/d*6,{mx:0,mz:0}):{mx:l/d,mz:c/d}}}return{mx:0,mz:0}}getEvasionChance(e){const t=.14+e.team.stats.DEX.value/20*.3,n=.32+.68*(e.stamina/100),a=.42+.58*Math.max(0,e.hp/Math.max(1,e.maxHp)),s=e.injuries.legs===2?.55:e.injuries.legs===1?.78:1;return Math.max(.04,Math.min(.54,t*n*a*s))}attemptFootballTackle(e,t){if(this.fbState.playPhase!=="live"||t.stunTimer>0||t.koTimer>0||t.tumbleTimer>0||t.tackleAttemptCd>0)return;t.tackleAttemptCd=.48,t.stamina=Math.max(0,t.stamina-14);const n=this.units.filter(d=>d.alive&&d.koTimer<=0&&d.side!==e.side&&Math.hypot(d.x-e.x,d.z-e.z)<3.8),a=this.getEvasionChance(e)*(n.length>=2?.35:1);if(e.breakTackleCd<=0&&Math.random()<a){e.breakTackleCd=.85,e.stamina=Math.max(0,e.stamina-12);const d=t.x-e.x,u=t.z-e.z,p=Math.hypot(d,u)||1;t.vx+=d/p*9.5,t.vz+=u/p*9.5,t.vy=4.5,t.tumbleTimer=.55,t.tumbleAngle=(Math.random()<.5?1:-1)*1.1,this.setCallout(e,Math.random()<.5?"JUKE!! 💨":"STIFF ARM!! 💪","#22C55E"),W.tackle(),W.speakTone("BROKEN TACKLE!","hype","normal"),this.pushFeed(`💨 ${e.playerName} evaded ${t.playerName}'s tackle!`,"#22C55E","ability");return}const s=e.injuries.arms*.14,o=!this.fbState.isNeutralSite&&this.homeTeam&&e.side==="B"?this.homeTeam.homeModifier.awayFumbleBonus:0;if(Math.random()<.09+s+o){this.fumbleBall(this.football,e),this.pushFeed(`🧈 SLIPPERY FUMBLE by ${e.playerName}! Ball is skidding across the turf!`,"#F59E0B","fumble"),W.sadTrombone();return}const r=t.team.stats.STR.value,l=e.team.stats.STR.value,c=Math.max(26,36+r*1.35-l*.65+(100-e.stamina)*.22+(n.length-1)*14);if(e.stability=Math.max(0,e.stability-c),e.stamina=Math.max(0,e.stamina-16),e.hitFlash=.14,e.vy=Math.max(e.vy,2.4),this.applyLimbTrauma(e,.25),W.tackle(),this.stadium.addShake(.22),e.stability>0){e.vx*=.45,e.vz*=.45,t.vx*=.4,t.vz*=.4,this.setCallout(e,`DRAGGING ${t.team.id}!! (${Math.round(e.stability)}% BAL)`,"#FACC15");return}this.triggerPileupAndTackle(e,t)}triggerPileupAndTackle(e,t){const n=this.units.filter(s=>s.alive&&s.uid!==e.uid&&Math.hypot(s.x-e.x,s.z-e.z)<4.5).sort((s,o)=>Math.hypot(s.x-e.x,s.z-e.z)-Math.hypot(o.x-e.x,o.z-e.z)).slice(0,4);e.tumbleTimer=1.65,e.tumbleAngle=1.45,e.pileupStackY=0,n.forEach((s,o)=>{const r=o/Math.max(1,n.length)*Math.PI*2;s.x=e.x+Math.cos(r)*.65,s.z=e.z+Math.sin(r)*.55,s.vy=4.2+o*1.1,s.tumbleTimer=1.65,s.tumbleAngle=(o%2===0?-1:1)*(.95+o*.25),s.pileupStackY=.28+o*.34});const a=1+n.length;this.spawnBurstRing(e.x,e.z,3.8,"#FACC15"),a>=3?(this.setCallout(e,`💥 ${a}-MAN PILE-UP!!`,"#EF4444"),W.announcePileup(),this.pushFeed(`💥 MASSIVE ${a}-PLAYER PILE-UP on ${e.playerName}!`,"#F59E0B","ko")):this.setCallout(t,"KNOCKED DOWN!! 💥","#EF4444"),this.onFootballCarrierTackled(e,t)}findBestFootballReceiver(e){const t=e.side==="A"?1:-1;let n=null,a=-999;for(const s of this.units){if(!s.alive||s.uid===e.uid||s.side!==e.side||s.isSummon||!s.role.startsWith("WR")&&s.role!=="RB")continue;const o=(s.x-e.x)*t;if(o<2)continue;const r=this.findNearestEnemy(s,20),c=(r?Math.hypot(r.x-s.x,r.z-s.z):10)*2.2+Math.min(o,18)*.6;c>a&&(a=c,n=s)}return n}launchFootballPass(e,t){const n=e.side==="A"?1:-1,a=e.injuries.arms>0?(Math.random()-.5)*3.5:0,s=Math.max(-nt-1.5,Math.min(nt+1.5,t.x+n*2.8+a)),o=Math.max(-Ue+1.5,Math.min(Ue-1.5,t.z+a)),r=Math.hypot(s-e.x,o-e.z),l=Math.max(.45,Math.min(1.1,r/23));this.football.carrierUid=null,this.football.inPassFlight=!0,this.football.passStartX=e.x,this.football.passStartZ=e.z,this.football.passTargetX=s,this.football.passTargetZ=o,this.football.passFlightTime=l,this.football.passElapsed=0,this.football.passThrowerSide=e.side==="B"?"B":"A",this.stadium.setPassTarget(!0,s,o),this.setCallout(e,"GOING DEEP!! 🏈","#FACC15"),W.passThrow(),this.pushFeed(`${e.playerName} airs out a ${Math.round(r*2.2)}-yard spiral!`,"#38BDF8","ability")}onFootballCarrierTackled(e,t){if(this.fbState.playPhase!=="live")return;W.tackle(),W.playDeadTone(),this.stadium.addShake(.35),e.vy=5,e.stunTimer=1.4;const n=Math.round(Hf(e.x)),a=this.fbState.possession;if(e.side!==a){this.fbState.possession=e.side==="B"?"B":"A",this.fbState.down=1,this.fbState.ballOnYard=Math.max(5,Math.min(95,n)),this.fbFirstDownYard=this.fbState.possession==="A"?Math.min(100,this.fbState.ballOnYard+10):Math.max(0,this.fbState.ballOnYard-10),this.fbState.yardsToGo=Math.abs(this.fbFirstDownYard-this.fbState.ballOnYard),this.enterFootballDeadPhase(`INTERCEPTION RETURNED TO THE ${n}!`);return}const o=a==="A"?n>=this.fbFirstDownYard:n<=this.fbFirstDownYard;if(this.fbState.ballOnYard=Math.max(2,Math.min(98,n)),o){this.fbState.down=1,this.fbFirstDownYard=a==="A"?Math.min(100,this.fbState.ballOnYard+10):Math.max(0,this.fbState.ballOnYard-10),this.fbState.yardsToGo=Math.max(1,Math.abs(this.fbFirstDownYard-this.fbState.ballOnYard));const r=a==="B"&&!this.fbState.isNeutralSite,l=a==="A"?this.fbSideATeams[0].name:this.fbSideBTeams[0].name;W.announceFirstDown(r,l),this.stadium.triggerCrowdHype(1.8),this.pushFeed(`${r?"😠 BOO! ":"📣 "}FIRST DOWN ${l.toUpperCase()}!`,"#FACC15","system"),this.enterFootballDeadPhase(r?`BOO!! AWAY FIRST DOWN ${l.toUpperCase()}!`:`FIRST DOWN ${l.toUpperCase()}!`)}else this.advanceFootballDown(`TACKLED BY ${t.playerName.split(" ").slice(-1)[0].toUpperCase()}!`)}advanceFootballDown(e){this.fbState.down++;const t=this.fbState.possession;if(this.fbState.yardsToGo=Math.max(1,Math.abs(this.fbFirstDownYard-this.fbState.ballOnYard)),this.fbState.down>4){this.fbState.possession=t==="A"?"B":"A",this.fbState.down=1;const n=this.fbState.possession;this.fbFirstDownYard=n==="A"?Math.min(100,this.fbState.ballOnYard+10):Math.max(0,this.fbState.ballOnYard-10),this.fbState.yardsToGo=Math.max(1,Math.abs(this.fbFirstDownYard-this.fbState.ballOnYard)),this.pushFeed("TURNOVER ON DOWNS! Possession flips!","#EF4444","fumble"),W.sadTrombone(),this.enterFootballDeadPhase("TURNOVER ON DOWNS!")}else this.enterFootballDeadPhase(`${e} — ${this.formatDownBanner()}`)}onFootballTouchdown(e){if(this.fbState.playPhase!=="live")return;W.touchdown(e.team.name),this.stadium.triggerCrowdHype(3.2),this.stadium.addShake(.75);const t=e.side==="B"?"B":"A";t==="A"?this.fbState.scoreA+=7:this.fbState.scoreB+=7,this.pushFeed(`🏈 TOUCHDOWN ${e.playerName} (${e.team.id})!! (+7 PTS)`,"#22C55E","td"),this.setCallout(e,"TOUCHDOWN!! 🏈🎉","#22C55E");const n=t==="A"?"B":"A";this.fbState.possession=n,this.fbState.down=1,this.fbState.ballOnYard=n==="A"?25:75,this.fbFirstDownYard=n==="A"?35:65,this.fbState.yardsToGo=10,this.enterFootballDeadPhase(`TOUCHDOWN ${e.team.name.toUpperCase()}!! (${this.fbState.scoreA} - ${this.fbState.scoreB})`)}enterFootballDeadPhase(e){this.fbState.playPhase="dead",this.fbState.phaseBanner=e,this.fbPhaseTimer=this.fastSimMode?.02:1.55,this.stadium.setPassTarget(!1),this.football.inPassFlight=!1}formatDownBanner(){const e=["1ST","2ND","3RD","4TH"][Math.min(3,this.fbState.down-1)],t=this.fbState.possession==="A"&&this.fbFirstDownYard>=100||this.fbState.possession==="B"&&this.fbFirstDownYard<=0;return`${this.fbState.format==="quarters"?`${this.fbState.quarter<=4?`Q${this.fbState.quarter}`:"OT"} • `:""}${e} & ${t?"GOAL":this.fbState.yardsToGo}`}checkFootballGameEndOrQuarter(){if(this.fbState.format==="quarters")return this.fbState.quarter>=5&&this.fbState.scoreA!==this.fbState.scoreB?(this.finishFootballGame(),"ended"):this.fbState.clockRemaining<=0?this.fbState.quarter===2?(this.startHalftimeShow(),"halftime"):this.fbState.quarter<4?(this.fbState.quarter++,this.fbState.clockRemaining=32,this.pushFeed(`⏱️ START OF QUARTER ${this.fbState.quarter}!`,"#FACC15","system"),W.speakTone(`QUARTER ${this.fbState.quarter}!`,"pa","high"),"continue"):this.fbState.scoreA===this.fbState.scoreB?(this.fbState.quarter=5,this.fbState.clockRemaining=30,this.pushFeed("🔥 TIED AFTER Q4 — SUDDEN DEATH OVERTIME!!","#EF4444","system"),W.speakTone("OVERTIME!","hype","high"),"continue"):(this.finishFootballGame(),"ended"):"continue";const e=21,t=this.fbState.scoreA>=e||this.fbState.scoreB>=e,n=this.fbState.clockRemaining<=0&&this.fbState.scoreA!==this.fbState.scoreB;return t||n?(this.finishFootballGame(),"ended"):"continue"}finishFootballGame(){this.matchActive=!1;const e=this.fbState.scoreA>=this.fbState.scoreB?"A":"B",t=this.fbSideATeams[0],n=this.fbSideBTeams[0],a=e==="A"?t:n;W.touchdown(a.name);const s=t&&n?`${t.id} ${this.fbState.scoreA} - ${this.fbState.scoreB} ${n.id}`:`${this.fbState.scoreA} - ${this.fbState.scoreB}`;this.emitMatchEnd({winnerSide:e,winnerTeam:a,winMethod:"SCORE",mvpTeam:a,duration:this.matchTime,scoreSummary:s})}finishChaos4(e,t){this.matchActive=!1,W.touchdown(e.name),this.emitMatchEnd({winnerSide:"FFA",winnerTeam:e,winMethod:"SCORE",mvpTeam:e,duration:this.matchTime,scoreSummary:t||this.formatChaosScoreSummary()})}getPlayerMoveVector(){let e=0,t=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(t-=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(e+=1);const n=Math.hypot(e,t);if(n===0)return{x:0,z:0};if(e/=n,t/=n,this.stadium.cameraMode==="third_person"){const a=this.getCameraAttackDir();return{x:-t*a,z:e*a}}return{x:e,z:t}}playerSpaceAction(e){if(!(e.stunTimer>0||e.koTimer>0)){if(this.football.carrierUid===e.uid){if(this.isFootballRules){const t=this.findBestFootballReceiver(e);if(t){this.launchFootballPass(e,t);return}}else if(this.mode==="gauntlet"){const t=this.findPassTarget(e);if(t){this.throwBrawlPass(e,t);return}}}if(e.attackCd<=0){const t=this.getPlayerMoveVector(),n=t.x!==0||t.z!==0?t.x:e.facing,a=t.z;e.vx+=n*13,e.vz+=a*13,e.vy=3.8,e.attackCd=.6;const s=this.findNearestEnemy(e,3.8);s?this.isFootballRules&&this.football.carrierUid===s.uid?this.attemptFootballTackle(s,e):this.performMeleeHit(e,s):W.ability("boing")}}}computeBrawlAi(e){if(e.fearTimer>0){const n=this.findNearestEnemy(e,15);if(n){const a=Math.hypot(e.x-n.x,e.z-n.z)||1;return{mx:(e.x-n.x)/a,mz:(e.z-n.z)/a}}}if(this.mode==="rumble"||this.isDivisionFourWay){const n=Math.hypot(e.x,e.z);if(n>this.rumbleRadius-2.2)return{mx:-e.x/n,mz:-e.z/n}}if(!e.isMini&&!e.isSummon&&this.findNearestEnemy(e,10.5)){for(let a=0;a<e.abilityCds.length;a++)if(e.abilityCds[a]<=0){this.tryCastAbility(e,a);break}}if(this.mode==="gauntlet"&&this.football.carrierUid===e.uid){const a=(e.side==="A"?nt+2:-nt-2)-e.x;let s=Math.sin(this.matchTime*2.2+e.uid)*4-e.z*.25;const o=this.findNearestEnemy(e,4.2);o&&(s+=(e.z>=o.z?1:-1)*5.5);const r=Math.hypot(a,s)||1;return{mx:a/r,mz:s/r}}if(e.tauntUid!==null){const n=this.units.find(a=>a.uid===e.tauntUid&&a.alive);if(n)return this.moveAndAttackTarget(e,n)}if(this.football.active&&this.football.carrierUid===null){const n=Math.hypot(this.football.x-e.x,this.football.z-e.z);if(n<(this.mode==="gauntlet"?16:9)){const a=n||1;return{mx:(this.football.x-e.x)/a,mz:(this.football.z-e.z)/a}}}if(this.mode==="gauntlet"&&this.football.carrierUid!==null){const n=this.units.find(a=>a.uid===this.football.carrierUid&&a.alive);if(n&&this.isEnemy(e,n))return this.moveAndAttackTarget(e,n)}const t=this.findNearestEnemy(e,999);return t?this.moveAndAttackTarget(e,t):{mx:0,mz:0}}moveAndAttackTarget(e,t){const n=t.x-e.x,a=t.z-e.z,s=Math.hypot(n,a)||1;return s<=e.radius+t.radius+.65?(e.attackCd<=0&&this.performMeleeHit(e,t),{mx:0,mz:0}):{mx:n/s,mz:a/s}}performMeleeHit(e,t){const n=this.matchTime>45?1.55:1,a=(this.mode==="rumble"||this.isDivisionFourWay)&&this.football.carrierUid===e.uid?1.45:1,s=e.invertedTimer>0?.5:1,o=e.bigHeadTimer>0&&!e.bigHeadIsDebuff?1.6:1,r=e.baseDamage*e.buffDamageMult*n*a*s*o;e.attackCd=.78,e.vy=Math.max(e.vy,2.2);const l=t.x-e.x,c=t.z-e.z,d=Math.hypot(l,c)||1,u=e.bigHeadTimer>0&&!e.bigHeadIsDebuff?10.5:4.8;t.vx+=l/d*u,t.vz+=c/d*u,this.applyDamage(t,r,e,!0),W.tackle();for(const p of[this.football,...this.extraBalls])p.carrierUid===t.uid&&Math.random()<.34&&(this.fumbleBall(p,t),this.pushFeed(`${e.playerName} stripped a SLIPPERY FUMBLE from ${t.playerName}!`,"#F59E0B","fumble"))}tryCastAbility(e,t){if(!e.alive||e.stunTimer>0||e.koTimer>0)return!1;const n=e.abilities[t];return!n||e.abilityCds[t]>0?!1:(e.abilityCds[t]=n.cooldown,this.executeAbility(e,n),!0)}executeAbility(e,t){this.setCallout(e,t.callout,t.tintColor??e.team.primaryColor),W.announceAbility(t.name,t.primitive),this.callbacks.onChyron({tag:`${e.playerName.toUpperCase()} (${e.team.id}) • ${t.name.toUpperCase()}`,text:t.fact,color:e.team.primaryColor});const n=this.findNearestEnemy(e,22);switch(t.primitive){case"barricade_wall":{const a=n?(e.x+n.x)*.5:e.x+e.facing*5,s=n?n.z:e.z,o=new St,r=new gt({color:t.tintColor??e.team.primaryColor}),l=new lt({color:"#FACC15"});for(let c=-1.5;c<=1.5;c+=1){const d=new Ae(new ht(1.1,1.9,2.2),r);d.position.set(0,.95,c*2.4),o.add(d);const u=new Ae(new ht(1.18,.25,2.25),l);u.position.set(0,1.95,c*2.4),o.add(u)}o.position.set(a,0,s),this.stadium.entityGroup.add(o),this.walls.push({x:a,z:s,halfW:.9,halfZ:4.9,faction:e.faction,ttl:t.duration??6.5,mesh:o}),W.ability("boom"),this.stadium.addShake(.32),this.pushFeed(`🧱 ${e.playerName} built ${t.name} straight across the field!`,t.tintColor??"#FACC15","ability");break}case"wind_tunnel":{const a=e.side==="B"?-1:1,s=e.x+a*5,o=n?n.z:e.z,r=new Ae(new Bt(15,5.6),new lt({color:t.tintColor??"#38BDF8",transparent:!0,opacity:.34,side:dt,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(s,.058,o),this.stadium.fxGroup.add(r),this.windTunnels.push({x:s,z:o,halfW:7.5,halfZ:2.8,pushX:a*19,pushZ:0,faction:e.faction,ttl:t.duration??5.5,mesh:r}),W.teleportWhoosh(),this.pushFeed(`🌪️ ${e.playerName} opened ${t.name}, shoving players downfield!`,"#38BDF8","ability");break}case"rolling_hazard":{const a=n?Math.atan2(n.z-e.z,n.x-e.x):e.facing>0?0:Math.PI,s=new Jt(new en({map:Kn(t.projectileIcon??"🪨"),transparent:!0,depthWrite:!1}));s.scale.set(2.9,2.9,1),s.position.set(e.x,1.4,e.z),this.stadium.entityGroup.add(s),this.rollingHazards.push({x:e.x,z:e.z,vx:Math.cos(a)*14,vz:Math.sin(a)*14,radius:1.8,damage:t.damage??30,knockback:t.knockback??16,faction:e.faction,ownerUid:e.uid,ttl:2.8,hitUids:new Set,sprite:s}),W.ability("boom"),this.stadium.addShake(.35),this.pushFeed(`🎳 ${e.playerName} bowled ${t.name} across the turf!`,t.tintColor??"#F59E0B","ability");break}case"turf_crack":{const a=n?n.x:e.x+e.facing*5,s=n?n.z:e.z,o=new Ae(new Bt(12.5,2.5),new lt({color:t.tintColor??"#F59E0B",transparent:!0,opacity:.62,side:dt,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(a,.056,s),this.stadium.fxGroup.add(o),this.turfCracks.push({x:a,z:s,halfW:6.25,halfZ:1.25,faction:e.faction,ownerUid:e.uid,damage:t.damage??18,ttl:t.duration??6,mesh:o}),W.goreSplat(),this.stadium.addShake(.4),this.pushFeed(`⚡ ${e.playerName} ripped open ${t.name} across the grass!`,"#F59E0B","ability");break}case"illegal_cheap_shot":{const a=this.findNearestEnemy(e,8.5);if(a){const s=Math.hypot(a.x-e.x,a.z-e.z)||1;a.vx+=(a.x-e.x)/s*(t.knockback??15),a.vz+=(a.z-e.z)/s*(t.knockback??15),a.vy=7.5,a.tumbleTimer=1.3,a.tumbleAngle=1.4,a.stability=Math.max(0,a.stability-65),this.applyLimbTrauma(a,.92),this.spawnGoreBurst(a.x,a.z,7),this.stadium.addBloodSplatter(a.x,a.z,1.6),this.applyDamage(a,t.damage??38,e,!0),W.goreSplat(),this.stadium.addShake(.55),this.pushFeed(`💥 DIRTY HIT! ${e.playerName} nailed ${a.playerName} with ${t.name}!`,"#EF4444","gore"),this.runBlindRefPenaltyCheck(e,t.illegalPenalty??"UNNECESSARY ROUGHNESS (15 YDS)")}break}case"aura_debuff":{e.auraAbility=t,e.auraTimer=t.duration??5,this.spawnBurstRing(e.x,e.z,t.radius??5,t.tintColor??"#3B82F6"),W.ability("zap"),this.pushFeed(`${e.playerName} cast ${t.name}!`,e.team.primaryColor,"ability");break}case"self_buff":{e.buffTimer=Math.max(e.buffTimer,t.duration??4.8),e.buffSpeedMult=t.speedMult??1.5,e.buffDamageMult=t.damageMult??1.4,e.vy=4.6,this.spawnBurstRing(e.x,e.z,3.6,t.tintColor??"#FACC15"),W.ability("heal"),this.pushFeed(`${e.playerName} triggered ${t.name}!`,e.team.primaryColor,"ability");break}case"timed_backfire":{const a=this.roundNumber>=4?Math.max(1.8,(t.duration??4.5)*.5):t.duration??4.5;e.buffTimer=a,e.buffSpeedMult=t.speedMult??1.65,e.buffDamageMult=t.damageMult??1.45,e.backfireTimer=a,e.backfireAbility=t,this.spawnBurstRing(e.x,e.z,3.8,t.tintColor??"#F59E0B"),W.ability("boing");break}case"projectile":{const a=t.count??1,s=n?Math.atan2(n.z-e.z,n.x-e.x):e.facing>0?0:Math.PI;for(let o=0;o<a;o++){const r=a===1?0:(o-(a-1)/2)*.25;this.spawnProjectile(e,t,s+r)}W.ability(a>2?"zap":"boom"),this.pushFeed(`${e.playerName} fired ${t.name}!`,e.team.primaryColor,"ability");break}case"dash_slam":{const a=n?Math.atan2(n.z-e.z,n.x-e.x):e.facing>0?0:Math.PI,s=e.baseSpeed*(t.speedMult??2.35);e.dashTimer=t.duration??.62,e.dashVx=Math.cos(a)*s,e.dashVz=Math.sin(a)*s,e.dashDamage=t.damage??26,e.dashKnockback=t.knockback??11,e.dashHitUids.clear(),e.vy=4.4,this.spawnBurstRing(e.x,e.z,3.2,t.tintColor??e.team.primaryColor),W.ability("boom"),this.pushFeed(`${e.playerName} charged with ${t.name}!`,e.team.primaryColor,"ability");break}case"summon_minions":{if(this.isFootballRules||this.isChaos4Mode){e.buffTimer=4,e.buffSpeedMult=1.4,e.shield+=25,this.spawnBurstRing(e.x,e.z,3.6,t.tintColor??"#FACC15"),W.ability("boing");break}const a=Math.min(4,t.count??3),s=this.units.filter(r=>r.isSummon&&r.alive).length,o=Math.max(1,Math.min(a,26-s));for(let r=0;r<o;r++){const l=r/o*Math.PI*2+Math.random();this.spawnUnit(e.team,e.side,e.faction,e.x+Math.cos(l)*2.2,e.z+Math.sin(l)*2.2,!1,!0,t.minionLabel??`${e.team.name} Fan`,t.duration??7)}W.ability("boing");break}case"hazard_zone":{const a=n?n.x:e.x+e.facing*4,s=n?n.z:e.z;this.spawnHazardZone(e,t,a,s),W.ability("zap");break}case"crowd_control":{const a=t.radius??5,s=t.duration??2.4;this.spawnBurstRing(e.x,e.z,a,t.tintColor??"#FFE600");for(const o of this.units)!o.alive||!this.isEnemy(e,o)||Math.hypot(o.x-e.x,o.z-e.z)<=a&&(t.ccType==="fear"?o.fearTimer=Math.max(o.fearTimer,s):t.ccType==="confuse"?o.confuseTimer=Math.max(o.confuseTimer,s):t.ccType==="taunt"?(o.tauntUid=e.uid,o.tauntTimer=s):(o.stunTimer=Math.max(o.stunTimer,s),t.ccType==="flag"&&(o.flagRooted=!0)));W.ability(t.ccType==="flag"?"flag":"zap");break}case"steal_or_swap":{const a=t.radius??6.8,s=this.findNearestEnemy(e,a);if(s){const o=e.x,r=e.z;e.x=s.x,e.z=s.z,s.x=o,s.z=r,this.applyDamage(s,18,e,!0),e.hp=Math.min(e.maxHp,e.hp+16),this.spawnBurstRing(e.x,e.z,3.2,t.tintColor??"#FACC15")}W.teleportWhoosh();break}case"heal_or_shield":{const a=t.heal??28;e.hp=Math.min(e.maxHp,e.hp+a),e.shield=Math.min(50,e.shield+Math.round(a*.7)),e.stamina=Math.min(100,e.stamina+35),this.spawnBurstRing(e.x,e.z,3.2,t.tintColor??"#22C55E"),W.ability("heal");break}case"chaos_gamble":{const a=t.radius??4.8;if(Math.random()<.56){this.spawnBurstRing(e.x,e.z,a,t.tintColor??"#FACC15"),this.stadium.addShake(.55),W.ability("boom");for(const s of this.units){if(!s.alive||!this.isEnemy(e,s))continue;const o=Math.hypot(s.x-e.x,s.z-e.z);o<=a&&(this.applyDamage(s,t.damage??36,e,!0),s.vx+=(s.x-e.x)/(o||1)*11,s.vz+=(s.z-e.z)/(o||1)*11,s.vy=6.5)}this.pushFeed(`${e.playerName} HIT JACKPOT on ${t.name}!`,"#FACC15","ability")}else this.applyDamage(e,24,null,!1),e.stunTimer=Math.max(e.stunTimer,1.8),e.flippedTimer=Math.max(e.flippedTimer,2.2),e.vy=6,this.setCallout(e,"DISASTER!! 💀","#EF4444"),W.sadTrombone(),this.pushFeed(`${e.playerName} BLEW UP on ${t.name}!`,"#EF4444","fumble");break}case"weather_global":{const a=t.duration??5.5;this.globalWeatherTimer=a,this.globalWeatherSlow=t.speedMult??.62,this.globalWeatherCasterFaction=e.faction,this.stadium.triggerWeather(t.weatherType??"rain",a,t.tintColor??"#93C5FD"),W.ability("zap");break}case"flip_upside_down":{const a=t.radius??5.8,s=t.duration??4.5;this.spawnBurstRing(e.x,e.z,a,t.tintColor??"#F59E0B"),this.stadium.addShake(.35),W.flipWhoosh();for(const o of this.units)!o.alive||!this.isEnemy(e,o)||Math.hypot(o.x-e.x,o.z-e.z)<=a&&(o.flippedTimer=Math.max(o.flippedTimer,s),o.vy=7.2,this.applyLimbTrauma(o,.3),this.applyDamage(o,t.damage??22,e,!0),this.setCallout(o,"UPSIDE DOWN!! 🙃","#F59E0B"));this.pushFeed(`🙃 ${e.playerName} FLIPPED enemies with ${t.name}!`,"#F59E0B","ability");break}case"stat_reverse":{const a=t.radius??6,s=t.duration??5.2;this.spawnBurstRing(e.x,e.z,a,"#E879F9"),W.teleportWhoosh();for(const o of this.units)!o.alive||!this.isEnemy(e,o)||Math.hypot(o.x-e.x,o.z-e.z)<=a&&(o.invertedTimer=Math.max(o.invertedTimer,s));this.pushFeed(`🔄 ${e.playerName} INVERTED stats with ${t.name}!`,"#E879F9","ability");break}case"mass_teleport":{const a=t.radius??6.8;this.spawnBurstRing(e.x,e.z,a,"#22D3EE"),W.teleportWhoosh();for(const s of this.units)!s.alive||!this.isEnemy(e,s)||Math.hypot(s.x-e.x,s.z-e.z)<=a&&(this.spawnBurstRing(s.x,s.z,2.4,"#A855F7"),s.x=(Math.random()-.5)*(nt*1.7),s.z=(Math.random()-.5)*(Ue*1.65),s.y=4.5,s.vy=2,this.applyDamage(s,t.damage??21,e,!0),this.spawnBurstRing(s.x,s.z,2.8,"#22D3EE"),this.setCallout(s,"WHERE AM I?! 🌀","#22D3EE"));this.pushFeed(`🌀 ${e.playerName} WARPED enemies with ${t.name}!`,"#22D3EE","ability");break}case"big_head_mode":{const a=t.duration??5.5;if(W.bigHeadBoing(),this.stadium.addShake(.4),t.targetEnemies){const s=t.radius??6;this.spawnBurstRing(e.x,e.z,s,"#FACC15");for(const o of this.units)!o.alive||!this.isEnemy(e,o)||Math.hypot(o.x-e.x,o.z-e.z)<=s&&(o.bigHeadTimer=Math.max(o.bigHeadTimer,a),o.bigHeadIsDebuff=!0,o.vy=4)}else e.bigHeadTimer=Math.max(e.bigHeadTimer,a),e.bigHeadIsDebuff=!1,e.buffTimer=Math.max(e.buffTimer,a),e.buffDamageMult=t.damageMult??1.7,e.buffSpeedMult=t.speedMult??1.2,e.vy=5.5;this.pushFeed(`🗿 ${e.playerName} triggered ${t.name}!`,"#FACC15","ability");break}case"cartoon_gore":{const a=t.radius??5.2,s=n&&Math.hypot(n.x-e.x,n.z-e.z)<9?n.x:e.x,o=n&&Math.hypot(n.x-e.x,n.z-e.z)<9?n.z:e.z;this.spawnBurstRing(s,o,a,"#DC2626"),this.stadium.addBloodSplatter(s,o,2.3),this.spawnGoreBurst(s,o,11),this.stadium.addShake(.65),W.goreSplat();for(const r of this.units){if(!r.alive||!this.isEnemy(e,r))continue;const l=Math.hypot(r.x-s,r.z-o);l<=a&&(r.bleedTimer=3.2,r.vx+=(r.x-s)/(l||1)*(t.knockback??12),r.vz+=(r.z-o)/(l||1)*(t.knockback??12),r.vy=7.5,this.applyLimbTrauma(r,.6),this.stadium.addBloodSplatter(r.x,r.z,1.4),this.applyDamage(r,t.damage??35,e,!0))}this.pushFeed(`🩸 CARNAGE! ${e.playerName} triggered ${t.name}!`,"#DC2626","gore"),Math.random()<.22&&this.runBlindRefPenaltyCheck(e,"EXCESSIVE GORE (15 YDS)");break}case"annoying_chant":{const a=t.radius??7,s=t.duration??4.6;this.activeChant={text:t.chantText??t.callout,color:t.tintColor??e.team.primaryColor,timer:3},this.spawnBurstRing(e.x,e.z,a,t.tintColor??"#FACC15"),this.stadium.triggerCrowdHype(2.8),W.chantHorn();for(const o of this.units)!o.alive||!this.isEnemy(e,o)||Math.hypot(o.x-e.x,o.z-e.z)<=a&&(o.fearTimer=Math.max(o.fearTimer,Math.min(2.6,s*.55)),this.applyDamage(o,t.damage??15,e,!0),this.setCallout(o,"MAKE IT STOP!! 🙉","#F87171"));this.pushFeed(`📢 ${e.playerName} blasted "${t.chantText??t.name}"!`,t.tintColor??"#FACC15","chant");break}}}updateFieldAlteringEffects(e){for(let t=this.walls.length-1;t>=0;t--){const n=this.walls[t];n.ttl-=e;for(const a of this.units)if(!(!a.alive||a.faction===n.faction)&&Math.abs(a.x-n.x)<n.halfW+a.radius&&Math.abs(a.z-n.z)<n.halfZ+a.radius){const s=a.x>=n.x?1:-1;a.x=n.x+s*(n.halfW+a.radius+.25),a.vx=s*10,a.vy=3.5,a.stability=Math.max(0,a.stability-22),W.tackle()}n.ttl<=0&&(this.stadium.entityGroup.remove(n.mesh),this.walls.splice(t,1))}for(let t=this.windTunnels.length-1;t>=0;t--){const n=this.windTunnels[t];n.ttl-=e;for(const a of this.units)!a.alive||a.faction===n.faction||Math.abs(a.x-n.x)<n.halfW&&Math.abs(a.z-n.z)<n.halfZ&&(a.x+=n.pushX*e,a.z+=n.pushZ*e,a.stamina=Math.max(0,a.stamina-12*e));n.ttl<=0&&(this.stadium.fxGroup.remove(n.mesh),this.windTunnels.splice(t,1))}for(let t=this.rollingHazards.length-1;t>=0;t--){const n=this.rollingHazards[t];n.ttl-=e,n.x+=n.vx*e,n.z+=n.vz*e,n.sprite.position.set(n.x,1.45,n.z),n.sprite.material.rotation-=e*11;const a=this.units.find(s=>s.uid===n.ownerUid)??null;for(const s of this.units)!s.alive||s.faction===n.faction||n.hitUids.has(s.uid)||Math.hypot(s.x-n.x,s.z-n.z)<n.radius+s.radius&&(n.hitUids.add(s.uid),s.vx+=n.vx/14*n.knockback,s.vz+=n.vz/14*n.knockback,s.vy=7,s.tumbleTimer=1.1,s.tumbleAngle=1.3,this.applyLimbTrauma(s,.55),this.applyDamage(s,n.damage,a,!0),W.tackle(),this.stadium.addShake(.35));(n.ttl<=0||Math.abs(n.x)>Je+2||Math.abs(n.z)>Ue+2)&&(this.stadium.entityGroup.remove(n.sprite),this.rollingHazards.splice(t,1))}for(let t=this.turfCracks.length-1;t>=0;t--){const n=this.turfCracks[t];n.ttl-=e;for(const a of this.units)!a.alive||a.faction===n.faction||Math.abs(a.x-n.x)<n.halfW&&Math.abs(a.z-n.z)<n.halfZ&&(a.slowTimer=Math.max(a.slowTimer,.4),a.slowMult=Math.min(a.slowMult,.55),a.stability=Math.max(0,a.stability-28*e),Math.random()<1.2*e&&(this.applyLimbTrauma(a,.4),this.football.carrierUid===a.uid&&Math.random()<.35&&this.fumbleBall(this.football,a)));n.ttl<=0&&(this.stadium.fxGroup.remove(n.mesh),this.turfCracks.splice(t,1))}}spawnGoreBurst(e,t,n){if(this.fastSimMode)return;const a=["🩸","🩸","🩸","🥩","🦴","💀"];for(let s=0;s<n;s++){const o=new Jt(new en({map:Kn(a[Math.floor(Math.random()*a.length)]),transparent:!0,depthWrite:!1})),r=.85+Math.random()*.65;o.scale.set(r,r,1),o.position.set(e,1.4,t),this.stadium.entityGroup.add(o);const l=Math.random()*Math.PI*2,c=4+Math.random()*10;this.goreParticles.push({x:e,y:1.4,z:t,vx:Math.cos(l)*c,vy:6+Math.random()*8,vz:Math.sin(l)*c,ttl:1.2+Math.random()*.7,sprite:o})}}updateGoreParticles(e){for(let t=this.goreParticles.length-1;t>=0;t--){const n=this.goreParticles[t];n.ttl-=e,n.x+=n.vx*e,n.z+=n.vz*e,n.y+=n.vy*e,n.vy-=26*e,n.y<.35&&(n.y=.35,n.vy=-n.vy*.35,n.vx*=.65,n.vz*=.65),n.sprite.position.set(n.x,n.y,n.z),n.sprite.material.rotation+=e*8,n.sprite.material.opacity=Math.max(0,Math.min(1,n.ttl*1.4)),n.ttl<=0&&(this.stadium.entityGroup.remove(n.sprite),this.goreParticles.splice(t,1))}}spawnProjectile(e,t,n){const a=new Jt(new en({map:Kn(t.projectileIcon??"🏈"),transparent:!0,depthWrite:!1}));a.scale.set(1.65,1.65,1),a.position.set(e.x,1.6,e.z),this.stadium.entityGroup.add(a),this.projectiles.push({id:this.nextUid++,ownerUid:e.uid,ownerTeam:e.team,faction:e.faction,x:e.x,y:1.5,z:e.z,vx:Math.cos(n)*16,vy:4.8,vz:Math.sin(n)*16,damage:t.damage??22,knockback:t.knockback??7,splashRadius:t.radius??2.5,ttl:1.6,sprite:a})}spawnHazardZone(e,t,n,a){const s=t.radius??3.8,o=new Ae(Fa,new lt({color:t.tintColor??"#FF6600",transparent:!0,opacity:.44,side:dt,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.scale.set(s,s,1),o.position.set(n,.055,a),this.stadium.fxGroup.add(o);const r=t.duration??5;this.hazards.push({id:this.nextUid++,ownerUid:e.uid,ownerTeam:e.team,faction:e.faction,x:n,z:a,radius:s,dps:t.damage??12,slowMult:t.speedMult??.6,tintHex:t.tintColor??"#FF6600",ttl:r,maxTtl:r,mesh:o})}spawnBurstRing(e,t,n,a){if(this.fastSimMode)return;const s=new Ae(Ia,new lt({color:a,transparent:!0,opacity:.88,side:dt,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(e,.07,t),s.scale.set(.5,.5,1),this.stadium.fxGroup.add(s),this.bursts.push({mesh:s,age:0,maxAge:.48,maxRadius:n})}updateProjectiles(e){for(let t=this.projectiles.length-1;t>=0;t--){const n=this.projectiles[t];n.ttl-=e,n.x+=n.vx*e,n.z+=n.vz*e,n.y+=n.vy*e,n.vy-=14*e,n.y<.6&&(n.y=.6),n.sprite.position.set(n.x,n.y,n.z),n.sprite.material.rotation+=e*9;let a=!1;for(const s of this.units)if(!(!s.alive||s.faction===n.faction)&&Math.hypot(s.x-n.x,s.z-n.z)<s.radius+.95){a=!0;break}if(a||n.ttl<=0){if(a){this.spawnBurstRing(n.x,n.z,n.splashRadius,n.ownerTeam.primaryColor);const s=this.units.find(o=>o.uid===n.ownerUid)??null;for(const o of this.units){if(!o.alive||o.faction===n.faction)continue;const r=Math.hypot(o.x-n.x,o.z-n.z);r<=n.splashRadius&&(this.applyDamage(o,n.damage,s,!0),o.vx+=(o.x-n.x)/(r||1)*n.knockback,o.vz+=(o.z-n.z)/(r||1)*n.knockback,o.vy=Math.max(o.vy,4.2))}W.tackle()}this.stadium.entityGroup.remove(n.sprite),this.projectiles.splice(t,1)}}}updateHazards(e){for(let t=this.hazards.length-1;t>=0;t--){const n=this.hazards[t];n.ttl-=e,n.mesh.material.opacity=Math.min(.45,n.ttl/n.maxTtl*.55);const a=this.units.find(s=>s.uid===n.ownerUid)??null;for(const s of this.units)!s.alive||s.faction===n.faction||Math.hypot(s.x-n.x,s.z-n.z)<=n.radius&&(s.slowTimer=Math.max(s.slowTimer,.35),s.slowMult=Math.min(s.slowMult,n.slowMult),s.tintHex=n.tintHex,this.isFootballRules||this.applyDamage(s,n.dps*e,a,!1));n.ttl<=0&&(this.stadium.fxGroup.remove(n.mesh),this.hazards.splice(t,1))}}updateBursts(e){for(let t=this.bursts.length-1;t>=0;t--){const n=this.bursts[t];n.age+=e;const a=n.age/n.maxAge,s=.5+(n.maxRadius-.5)*(1-Math.pow(1-a,3));n.mesh.scale.set(s,s,1),n.mesh.material.opacity=Math.max(0,.88*(1-a)),n.age>=n.maxAge&&(this.stadium.fxGroup.remove(n.mesh),this.bursts.splice(t,1))}}resolveUnitSeparation(e){const t=this.units.filter(n=>n.alive);for(let n=0;n<t.length;n++){const a=t[n];for(let s=n+1;s<t.length;s++){const o=t[s],r=o.x-a.x,l=o.z-a.z,c=a.radius+o.radius,d=r*r+l*l;if(d>1e-4&&d<c*c){const u=Math.sqrt(d),p=(c-u)*6.5*e,_=r/u,b=l/u;a.x-=_*p,a.z-=b*p,o.x+=_*p,o.z+=b*p}}}}isCarryingAnyBall(e){return this.football.carrierUid===e?!0:this.extraBalls.some(t=>t.carrierUid===e)}updateSingleFootball(e,t){if(e.active){if(e.pickupLockTimer>0&&(e.pickupLockTimer-=t),e.inPassFlight){e.passElapsed+=t;const n=Math.min(1,e.passElapsed/e.passFlightTime);e.x=e.passStartX+(e.passTargetX-e.passStartX)*n,e.z=e.passStartZ+(e.passTargetZ-e.passStartZ)*n,e.y=1.6+Math.sin(n*Math.PI)*9.5,e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=Math.atan2(-(e.passTargetZ-e.passStartZ),e.passTargetX-e.passStartX),e.mesh.rotation.x+=t*22,e.beacon.position.set(e.x,.06,e.z),this.stadium.setPassTarget(!0,e.passTargetX,e.passTargetZ),n>=1&&(e.inPassFlight=!1,this.stadium.setPassTarget(!1),this.resolveFootballPassLanding());return}if(e.carrierUid!==null){const n=this.units.find(a=>a.uid===e.carrierUid&&a.alive&&a.koTimer<=0);if(!n)e.carrierUid=null,e.vy=5.5,e.pickupLockTimer=.35;else{e.x=n.x+n.facing*.9,e.z=n.z+.15,e.y=n.y+1.55+Math.sin(this.matchTime*10)*.12,e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.set(.2,n.facing>0?0:Math.PI,Math.sin(this.matchTime*10)*.25),e.beacon.position.set(n.x,.06,n.z);const a=1.2+Math.sin(this.matchTime*9)*.18;if(e.beacon.scale.set(a,a,1),this.isChaos4Mode&&this.fbState.chaosScores){if(this.isPlusDivisionMode?n.plusGoalAxis==="W"&&n.x<=-Dt||n.plusGoalAxis==="E"&&n.x>=Dt||n.plusGoalAxis==="N"&&n.z<=-Dt||n.plusGoalAxis==="S"&&n.z>=Dt:n.chaosGoalDir>0&&n.x>=nt||n.chaosGoalDir<0&&n.x<=-nt){const o=this.fbState.chaosScores.find(c=>c.teamId===n.team.id);o&&(o.score+=7),W.touchdown(n.team.name),this.stadium.triggerCrowdHype(2.8),this.stadium.addShake(.7);const r=this.isPlusDivisionMode?"DIVISION TD":"CHAOS TD";if(this.pushFeed(`🏈 ${r}! ${n.playerName} (${n.team.id}) reaches the ${n.team.name} end zone (+7)!`,n.team.primaryColor,"td"),!!(o&&(o.score>=21||this.isPlusDivisionMode&&this.fbState.clockRemaining<=0))&&o){this.finishChaos4(n.team,this.formatChaosScoreSummary());return}if(this.isPlusDivisionMode){e.carrierUid=null,e.mesh.visible=!1,e.beacon.visible=!1,this.fbState.phaseBanner=`🏈 TOUCHDOWN ${n.team.name.toUpperCase()}! (${(o==null?void 0:o.score)??7} PTS) — RESETTING CENTER SCRAMBLE...`,this.plusResetTimer=this.fastSimMode?.02:1.4;return}else this.resetBall(e,0,(Math.random()-.5)*10,7)}}else if(this.isFootballRules&&this.fbState.playPhase==="live"){if(n.side==="A"&&n.x>=nt){this.onFootballTouchdown(n);return}if(n.side==="B"&&n.x<=-nt){this.onFootballTouchdown(n);return}}else if(this.mode==="gauntlet"){if(n.side==="A"&&n.x>=nt){this.finishGauntlet("A","TOUCHDOWN",n.team);return}if(n.side==="B"&&n.x<=-nt){this.finishGauntlet("B","TOUCHDOWN",n.team);return}}}}else{if(e.x+=e.vx*t,e.z+=e.vz*t,e.y+=e.vy*t,e.vy-=20*t,e.y<=.65&&(e.y=.65,Math.abs(e.vy)>1.8?(e.vy=-e.vy*.66,e.vx+=(Math.random()-.5)*4.5,e.vz+=(Math.random()-.5)*4.5):e.vy=0,e.vx*=.91,e.vz*=.91),this.isPlusDivisionMode){const n=ii(e.x,e.z,1,Dt-.5);e.x=n.x,e.z=n.z}else e.x=Math.max(-nt+1,Math.min(nt-1,e.x)),e.z=Math.max(-Ue+1,Math.min(Ue-1,e.z));if(e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.x+=t*11,e.mesh.rotation.z+=t*8,e.beacon.position.set(e.x,.06,e.z),e.pickupLockTimer<=0&&e.y<2.2){for(const n of this.units)if(!(!n.alive||n.stunTimer>0||n.koTimer>0||n.isSummon)&&Math.hypot(n.x-e.x,n.z-e.z)<n.radius+1.2){if(n.injuries.arms>0&&Math.random()<.25){e.vx=(Math.random()-.5)*9,e.vz=(Math.random()-.5)*9,e.vy=4.5,e.pickupLockTimer=.35,this.setCallout(n,"SLIPPED OUT!! 🧈","#F59E0B");break}e.carrierUid=n.uid,this.setCallout(n,"GOT THE ROCK! 🏈","#FACC15"),W.ability("boing");break}}}}}resolveFootballPassLanding(){const e=this.football.passTargetX,t=this.football.passTargetZ,n=this.football.passThrowerSide;let a=null,s=4.4,o=null,r=2;for(const l of this.units){if(!l.alive||l.stunTimer>0||l.koTimer>0||l.isSummon)continue;const c=Math.hypot(l.x-e,l.z-t);l.side===n&&c<s?(s=c,a=l):l.side!==n&&c<r&&(r=c,o=l)}o&&(!a||r<s*.58)&&Math.random()<.55?(this.football.carrierUid=o.uid,this.setCallout(o,"INTERCEPTED!! PICK-6!! 🔥","#EF4444"),W.ability("boom"),W.speakTone("INTERCEPTED!","hype","high"),this.stadium.triggerCrowdHype(2.2),this.stadium.addShake(.45),this.pushFeed(`😱 INTERCEPTION BY ${o.playerName} (${o.team.id})!`,"#EF4444","fumble")):a&&(!o||s<=r*1.45||Math.random()<.65)?(this.football.carrierUid=a.uid,this.setCallout(a,"CAUGHT IT!! 🏈","#22C55E"),W.ability("heal"),this.pushFeed(`🙌 ${a.playerName} hauls in the catch!`,"#22C55E","ability")):(W.playDeadTone(),this.pushFeed(o?`✋ ${o.playerName} swatted the pass!`:"Incomplete pass — ball bounces off the turf!","#94A3B8","system"),this.advanceFootballDown(o?"PASS BROKEN UP!":"INCOMPLETE PASS"))}fumbleBall(e,t){e.carrierUid=null,e.pickupLockTimer=.55;const n=Math.random()*Math.PI*2;e.vx=Math.cos(n)*9.5,e.vz=Math.sin(n)*9.5,e.vy=7.2,this.setCallout(t,"SLIPPERY FUMBLE!! 🏈","#EF4444")}findPassTarget(e){let t=null,n=-999;const a=e.side==="A"?1:-1;for(const s of this.units){if(!s.alive||s.uid===e.uid||s.side!==e.side||s.isSummon)continue;const o=(s.x-e.x)*a;o>2&&o<18&&o>n&&(n=o,t=s)}return t}throwBrawlPass(e,t){const n=t.x-e.x,a=t.z-e.z,s=Math.hypot(n,a)||1;this.football.carrierUid=null,this.football.pickupLockTimer=.25,this.football.vx=n/s*16,this.football.vz=a/s*16,this.football.vy=7.5,this.setCallout(e,`HAIL MARY TO ${t.team.id}!`,"#FACC15"),W.passThrow()}applyDamage(e,t,n,a){if(!e.alive||e.koTimer>0)return;let s=this.isPlusDivisionMode?t*.72:this.isFootballRules?t*.9:t;if(e.shield>0){const o=Math.min(e.shield,s);e.shield-=o,s-=o}if(e.hp-=s,a&&(e.hitFlash=.14),n&&(n.damageDealt+=t),e.hp<=0)if((this.isFootballRules||this.isChaos4Mode)&&!e.isMini&&!e.isSummon){const o=(e.team.stats.CON.value-12)*.04;if(e.koTimer=Math.max(1,1.65-o),e.hp=1,e.vy=6.5,e.lastWearKey="",this.syncUnitWearTexture(e),!e.useHumanSprite){const r=e.sprite.material;r.map=Ot(e.team,"ko"),r.needsUpdate=!0}this.setCallout(e,"KNOCKED OUT!! 💫","#EF4444"),W.ko(),this.isFootballRules&&this.football.carrierUid===e.uid&&this.onFootballCarrierTackled(e,n??e)}else this.killUnit(e,n,"ko")}killUnit(e,t,n){if(e.alive){e.alive=!1,e.hp=0,e.auraMesh.visible=!1;for(const a of[this.football,...this.extraBalls])a.carrierUid===e.uid&&this.fumbleBall(a,e);if(n==="ko"){if(e.lastWearKey="",this.syncUnitWearTexture(e),!e.useHumanSprite){const a=e.sprite.material;a.map=Ot(e.team,"ko"),a.needsUpdate=!0}e.vy=7,W.ko(),t&&t.kills++,!e.isMini&&!e.isSummon?(this.stadium.addBloodSplatter(e.x,e.z,1.3),this.spawnGoreBurst(e.x,e.z,4),this.pushFeed(`${t?t.playerName:"Chaos"} DESTROYED ${e.playerName}!`,"#EF4444","ko"),this.stadium.addShake(.25)):(this.isFootballRules||this.isChaos4Mode)&&e.isMini&&!e.isSummon&&(this.stadium.addBloodSplatter(e.x,e.z,.9),this.spawnGoreBurst(e.x,e.z,3),this.pushFeed(`💀 ${t?t.playerName:"Chaos"} KILLED ${e.playerName} (${e.team.id}) — bench backup warming up!`,"#F87171","gore"))}else e.koFade=.2}}checkWinConditions(){if(!(!this.matchActive||this.isFootballRules||this.isChaos4Mode))if(this.mode==="gauntlet"){const e=this.units.filter(n=>n.alive&&!n.isSummon&&n.side==="A"),t=this.units.filter(n=>n.alive&&!n.isSummon&&n.side==="B");e.length===0&&t.length>0?this.finishGauntlet("B","KNOCKOUT"):t.length===0&&e.length>0?this.finishGauntlet("A","KNOCKOUT"):e.length===0&&t.length===0&&this.finishGauntlet("A","OVERTIME")}else{const e=this.units.filter(n=>n.alive&&!n.isSummon);if(new Set(e.map(n=>n.faction)).size<=1){const n=e[0]??this.units[0];this.matchActive=!1,W.touchdown(n.team.name),this.stadium.addShake(.75),this.pushFeed(`🏆 ${n.team.city.toUpperCase()} ${n.team.name.toUpperCase()} WIN THE BRAWL!`,"#FACC15","td"),this.emitMatchEnd({winnerSide:"FFA",winnerTeam:n.team,winMethod:"KNOCKOUT",mvpTeam:n.team,duration:this.matchTime})}}}finishGauntlet(e,t,n){if(!this.matchActive)return;this.matchActive=!1,W.touchdown(n==null?void 0:n.name),this.stadium.addShake(.8);const s=this.units.filter(c=>c.side===e&&!c.isMini&&!c.isSummon).sort((c,d)=>d.kills*100+d.damageDealt-(c.kills*100+c.damageDealt))[0],o=n??(s==null?void 0:s.team)??this.units[0].team;for(const c of this.units)c.side!==e&&c.alive&&(c.vy=11);const r=this.units.filter(c=>c.side===e&&c.alive&&!c.isSummon).length,l=t==="TOUCHDOWN"?`${o.id} TD Win`:`${o.id} KO (${r} left)`;this.emitMatchEnd({winnerSide:e,winnerTeam:o,winMethod:t,mvpTeam:o,duration:this.matchTime,scoreSummary:l})}getCameraAttackDir(){if(this.controlledUid!==null){const e=this.units.find(t=>t.uid===this.controlledUid&&t.alive);if(e)return e.side==="B"?-1:1}if(this.isFootballRules){const e=this.football.carrierUid?this.units.find(t=>t.uid===this.football.carrierUid&&t.alive):null;return e?e.side==="B"?-1:1:this.fbState.possession==="B"?-1:1}return 1}updateCameraFocus(){const e=this.getCameraAttackDir();if(this.controlledUid!==null){const t=this.units.find(n=>n.uid===this.controlledUid&&n.alive);if(t){this.stadium.focusCamera(t.x,t.z,e);return}}if(this.isPlusDivisionMode&&this.football.active){let t=1,n=0;const a=this.football.carrierUid!==null?this.units.find(s=>s.uid===this.football.carrierUid&&s.alive):null;(a==null?void 0:a.plusGoalAxis)==="W"?(t=-1,n=0):(a==null?void 0:a.plusGoalAxis)==="E"?(t=1,n=0):(a==null?void 0:a.plusGoalAxis)==="N"?(t=0,n=-1):(a==null?void 0:a.plusGoalAxis)==="S"&&(t=0,n=1),this.stadium.focusCamera(this.football.x,this.football.z,e,t,n)}else(this.mode==="gauntlet"||this.isFootballRules)&&this.football.active?this.stadium.focusCamera(this.football.x,this.football.z,e):this.stadium.focusCamera(0,0,e)}isEnemy(e,t){return e.faction!==t.faction}findNearestEnemy(e,t){let n=null,a=t;for(const s of this.units){if(!s.alive||!this.isEnemy(e,s))continue;const o=Math.hypot(s.x-e.x,s.z-e.z);o<a&&(a=o,n=s)}return n}setCallout(e,t,n){e.calloutText=t,e.calloutTimer=2.4,e.calloutColor=n}pushFeed(e,t,n){this.callbacks.onFeed({id:this.nextFeedId++,time:this.matchTime,text:e,color:t,type:n})}}function kf(i){const e=[...i];for(let t=e.length-1;t>0;t--){const n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e}class zf{constructor(){U(this,"rounds",[]);U(this,"currentRoundIndex",0);U(this,"champion",null)}startNew(e){this.rounds=[],this.currentRoundIndex=0,this.champion=null;const t=e.filter(s=>s.conference==="AFC"),n=e.filter(s=>s.conference==="NFC"),a={roundNumber:1,title:"ROUND 1: CONFERENCE WAR (16 vs 16)",subtitle:"All 32 mascots collide! Winning conference advances — then splits in half.",sideAName:"AFC",sideBName:"NFC",sideAColor:"#00338D",sideBColor:"#A71930",sideATeams:t,sideBTeams:n};return this.rounds.push(a),a}get currentRound(){return this.rounds[this.currentRoundIndex]??null}recordWinner(e,t,n){var b,x;const a=this.currentRound;if(!a)return{nextRound:null,champion:null};a.winner=e,a.winMethod=t,a.mvpTeamId=n.id;const s=e==="A"?a.sideATeams:a.sideBTeams;if(s.length<=1)return this.champion=s[0]??n,{nextRound:null,champion:this.champion};const o=a.roundNumber+1;let r=[],l=[],c="",d="",u="",p="";if(s.length===16){r=s.filter(f=>f.division==="North"||f.division==="East"),l=s.filter(f=>f.division==="South"||f.division==="West");const h=s[0].conference;c=`ROUND 2: ${h} CIVIL WAR (8 vs 8 + Minis)`,d=`${h} North & East betray ${h} South & West! Mini-mascots pad squads to 11v11.`,u=`${h} N/E`,p=`${h} S/W`}else if(s.length===8){const h=Array.from(new Set(s.map(C=>C.division)));r=s.filter(C=>C.division===h[0]),l=s.filter(C=>C.division===h[1]);const f=s[0].conference;c="ROUND 3: DIVISION SHOWDOWN (4 vs 4 + Minis)",d=`${f} ${h[0]} vs ${f} ${h[1]} — backed by 7 mini-mascots per side!`,u=`${f} ${h[0]}`,p=`${f} ${h[1]}`}else if(s.length===4){const h=kf(s);r=h.slice(0,2),l=h.slice(2,4),c="ROUND 4: BETRAYAL SEMIFINALS (2 vs 2 + Minis)",d="Division rivals turn on each other with 9 mini-mascots each!",u=`${r[0].id} & ${r[1].id}`,p=`${l[0].id} & ${l[1].id}`}else r=[s[0]],l=[s[1]],c="ROUND 5: THE SUPER BRAWL (1 vs 1 + 10 MINIS EACH!)",d=`${r[0].city} ${r[0].name} vs ${l[0].city} ${l[0].name} — armies of tiny clones collide!`,u=r[0].name,p=l[0].name;const _={roundNumber:o,title:c,subtitle:d,sideAName:u,sideBName:p,sideAColor:((b=r[0])==null?void 0:b.primaryColor)??"#00338D",sideBColor:((x=l[0])==null?void 0:x.primaryColor)??"#A71930",sideATeams:r,sideBTeams:l};return this.rounds.push(_),this.currentRoundIndex=this.rounds.length-1,{nextRound:_,champion:null}}}class Vf{constructor(){U(this,"matches",[]);U(this,"champion",null);U(this,"activeMatchId",null)}startNew(e){this.matches=[],this.champion=null,this.activeMatchId=null;const t=[{conf:"AFC",div:"North"},{conf:"AFC",div:"East"},{conf:"AFC",div:"South"},{conf:"AFC",div:"West"},{conf:"NFC",div:"North"},{conf:"NFC",div:"East"},{conf:"NFC",div:"South"},{conf:"NFC",div:"West"}];for(const{conf:n,div:a}of t){const s=e.filter(o=>o.conference===n&&o.division===a);this.matches.push({id:`div_${n}_${a}`,stage:"division",stageLabel:"DIVISION CROWN",title:`${n} ${a} Championship`,conference:n,division:a,teams:s})}this.matches.push({id:"po_afc_1",stage:"divisional",stageLabel:"AFC DIVISIONAL",title:"AFC North vs AFC East",conference:"AFC",teams:[]},{id:"po_afc_2",stage:"divisional",stageLabel:"AFC DIVISIONAL",title:"AFC South vs AFC West",conference:"AFC",teams:[]},{id:"po_nfc_1",stage:"divisional",stageLabel:"NFC DIVISIONAL",title:"NFC North vs NFC East",conference:"NFC",teams:[]},{id:"po_nfc_2",stage:"divisional",stageLabel:"NFC DIVISIONAL",title:"NFC South vs NFC West",conference:"NFC",teams:[]}),this.matches.push({id:"conf_afc",stage:"conference",stageLabel:"AFC CHAMPIONSHIP",title:"AFC Title Game",conference:"AFC",teams:[]},{id:"conf_nfc",stage:"conference",stageLabel:"NFC CHAMPIONSHIP",title:"NFC Title Game",conference:"NFC",teams:[]}),this.matches.push({id:"super_brawl",stage:"superbrawl",stageLabel:"THE SUPER BRAWL",title:"SUPER BRAWL CHAMPIONSHIP",teams:[]})}getMatch(e){return this.matches.find(t=>t.id===e)??null}isMatchPlayable(e){return e.winner?!1:e.stage==="division"?e.teams.length===4:e.teams.length===2}getNextPlayableMatch(){return this.matches.find(e=>this.isMatchPlayable(e))??null}recordWinner(e,t,n){const a=this.getMatch(e);a&&(a.winner=t,a.scoreSummary=n,this.propagateBracket())}quickSimMatch(e){const t=this.getMatch(e);if(!t||!this.isMatchPlayable(t))return null;const n=t.teams.map(o=>{const l=(o.stats.STR.value+o.stats.DEX.value+o.stats.CON.value+o.stats.INT.value+o.stats.CHA.value+o.stats.CHAOS.value*.85)*.5+Math.random()*(26+o.stats.CHAOS.value*.9);return{team:o,roll:l}});n.sort((o,r)=>r.roll-o.roll);const a=n[0].team,s=t.stage==="division"?"21 pts • 4-Goal Plus Crown (Sim)":`${14+Math.floor(Math.random()*21)} - ${7+Math.floor(Math.random()*14)} (Sim)`;return this.recordWinner(e,a,s),a}simCurrentStage(){const e=this.getNextPlayableMatch();if(!e)return;const t=e.stage;for(const n of this.matches)n.stage===t&&this.isMatchPlayable(n)&&this.quickSimMatch(n.id)}propagateBracket(){const e=a=>{var s;return(s=this.getMatch(a))==null?void 0:s.winner},t=[["po_afc_1","div_AFC_North","div_AFC_East"],["po_afc_2","div_AFC_South","div_AFC_West"],["po_nfc_1","div_NFC_North","div_NFC_East"],["po_nfc_2","div_NFC_South","div_NFC_West"],["conf_afc","po_afc_1","po_afc_2"],["conf_nfc","po_nfc_1","po_nfc_2"],["super_brawl","conf_afc","conf_nfc"]];for(const[a,s,o]of t){const r=this.getMatch(a);if(!r)continue;const l=e(s),c=e(o),d=[];l&&d.push(l),c&&d.push(c),r.teams=d}const n=this.getMatch("super_brawl");n!=null&&n.winner&&(this.champion=n.winner)}}const ke=jo;function Wf(i){const e=i.stats.STR.value,t=i.stats.INT.value,n=i.stats.DEX.value,a=i.stats.CHAOS.value,s=Math.round(Math.min(75,Math.max(32,48+(e-t)*3))),o=t>=14?"Smart Ability IQ":t<=10?"Reckless Chaos AI":"Balanced AI";return`${e>=16?"💪 Ground & Pound":n>=16?"⚡ Speed & Jukes":a>=18?"🎲 Pure Anarchy":t>=15?"🧠 Tactical Air Raid":"🏈 Smashmouth"} • ~${s}% Runs • ${o}`}const $f={broadcast:"📺 Broadcast",third_person:"🎥 3rd-Person",action:"🏃 Action"},ai={aura_debuff:"💧 AURA",self_buff:"🔥 BUFF",projectile:"🎯 THROW",dash_slam:"💨 SLAM",summon_minions:"👥 SUMMON",hazard_zone:"☣️ HAZARD",crowd_control:"🚩 CC",steal_or_swap:"🧲 STEAL",heal_or_shield:"🛡️ HEAL",chaos_gamble:"🎲 GAMBLE",weather_global:"⛈️ WEATHER",timed_backfire:"💣 BACKFIRE",flip_upside_down:"🙃 FLIP",stat_reverse:"🔄 INVERT",mass_teleport:"🌀 WARP",big_head_mode:"🗿 BIG HEAD",cartoon_gore:"🩸 GORE",annoying_chant:"📢 CHANT",barricade_wall:"🧱 WALL",wind_tunnel:"🌪️ WIND",rolling_hazard:"🎳 ROLL",turf_crack:"⚡ CRACK",illegal_cheap_shot:"🕶️ DIRTY"};class Xf{constructor(){U(this,"stadium");U(this,"sim");U(this,"gauntlet",new zf);U(this,"bracket",new Vf);U(this,"overlayEl");U(this,"hudRoot");U(this,"feed",[]);U(this,"chyron",{tag:"WELCOME TO D.A.F.T.",text:"Dumb American Football Tool™ — Zero analytics, 100% brainrot. 32 cursed franchises, blind refs, limb trauma, 4-goal + scrambles & zero mercy!",color:"#FACC15"});U(this,"modalState","title");U(this,"prevModalState","title");U(this,"lastResult",null);U(this,"pendingMatch",null);U(this,"vsInspectedTeam",ke.find(e=>e.id==="SEA")??ke[0]);U(this,"codexTeam",ke.find(e=>e.id==="SEA")??ke[0]);U(this,"favoriteTeamId","SEA");U(this,"footballOpponentId","SF");U(this,"preferredPlayoffRules","football");U(this,"footballFormat","quarters");U(this,"isFastSimming",!1);U(this,"fastSimStatus","");U(this,"fastSimLiveScore","");U(this,"otherModesOpen",!1);U(this,"isFullscreen",!1);U(this,"unitTagMap",new Map);U(this,"refTagEl");U(this,"bannerLayerEl");U(this,"lastBannerSig","");U(this,"lastPhaseSeen","");U(this,"lastFrameTime",performance.now());U(this,"hudThrottle",0);U(this,"loop",e=>{const t=Math.min(.05,(e-this.lastFrameTime)/1e3);this.lastFrameTime=e,this.sim.update(t),this.stadium.update(t),this.renderUnitOverlays();const n=this.sim.isFootballRules?this.sim.fbState.playPhase:"";if(n!==this.lastPhaseSeen&&this.modalState==="none"){const a=["intro_home","intro_away","halftime"].includes(this.lastPhaseSeen),s=["intro_home","intro_away","halftime"].includes(n);this.lastPhaseSeen=n,(a||s)&&this.renderHud()}this.hudThrottle+=t,this.hudThrottle>=.14&&(this.hudThrottle=0,this.modalState==="none"&&this.updateLiveHudNumbers()),requestAnimationFrame(this.loop)});const e=document.getElementById("canvas-container");this.overlayEl=document.getElementById("overlay-layer"),this.hudRoot=document.getElementById("hud-root"),this.bannerLayerEl=document.createElement("div"),this.overlayEl.appendChild(this.bannerLayerEl),this.refTagEl=document.createElement("div"),this.refTagEl.className="unit-tag",this.overlayEl.appendChild(this.refTagEl),this.stadium=new Nf(e),this.sim=new Gf(this.stadium,{onFeed:o=>{this.feed.unshift(o),this.feed.length>26&&this.feed.pop()},onChyron:o=>{this.chyron=o},onMatchEnd:o=>{this.handleMatchEnd(o)}}),this.sim.favoriteTeamId=this.favoriteTeamId,this.isFullscreen=this.checkIsFullscreen();const t=()=>{const o=this.checkIsFullscreen();o!==this.isFullscreen&&(this.isFullscreen=o,this.renderHud())};document.addEventListener("fullscreenchange",t),window.addEventListener("resize",t),this.stadium.renderer.domElement.addEventListener("pointerdown",o=>{if(W.unlock(),this.modalState!=="none")return;const r=this.sim.pickUnitAtScreen(o.clientX,o.clientY);r?(this.sim.selectedUid=r.uid,this.renderHud()):(this.sim.selectedUid=null,this.renderHud())}),window.addEventListener("keydown",o=>{if(this.modalState==="none"&&this.sim.matchActive){if(o.code==="KeyP")this.sim.paused=!this.sim.paused,this.renderHud();else if(o.code==="KeyC")this.cycleCameraMode();else if(this.sim.controlledUid===null){const r={Digit1:1,Digit2:2,Digit3:5,Digit4:10,Digit5:20};r[o.code]!==void 0&&(this.sim.speedMultiplier=r[o.code],this.renderHud())}}});const n=ke.find(o=>o.id==="SEA")??ke[0],a=ke.find(o=>o.id==="SF")??ke[1];this.sim.startFootballMatch([n],[a],n.name,a.name,n.primaryColor,a.primaryColor,this.footballFormat,!1,!0),this.sim.paused=!0,new URLSearchParams(window.location.search).get("mode")==="bracket"&&(this.bracket.startNew(ke),this.sim.paused=!0,this.modalState="bracket"),this.renderHud(),requestAnimationFrame(this.loop)}checkIsFullscreen(){return typeof document>"u"||typeof window>"u"?!1:!!(document.fullscreenElement||window.innerHeight>=window.screen.height-4&&window.innerWidth>=window.screen.width-4)}cycleCameraMode(){const e=["third_person","broadcast","action"],t=e[(e.indexOf(this.stadium.cameraMode)+1)%e.length];this.stadium.cameraMode=t,this.renderHud()}openVsPage(e){this.pendingMatch=e;const t=e.allTeams&&e.allTeams.length>0?e.allTeams:[...e.sideATeams,...e.sideBTeams],n=t.find(a=>a.id===this.favoriteTeamId);this.vsInspectedTeam=n??t[0]??ke[0],this.sim.paused=!0,this.modalState="vs",this.renderHud()}launchPendingMatch(e=!1){const t=this.pendingMatch;t&&(W.unlock(),this.feed=[],this.sim.favoriteTeamId=this.favoriteTeamId,this.sim.speedMultiplier=1,W.currentSpeed=1,this.sim.paused=!1,this.modalState="none",this.lastPhaseSeen="",t.sourceMode==="rumble"?this.sim.startRoyalRumble(ke):t.sourceMode==="chaos4"&&t.allTeams&&t.allTeams.length===4?this.sim.startChaos4Football(t.allTeams):t.sourceMode==="bracket"&&t.allTeams&&t.allTeams.length===4?(this.bracket.activeMatchId=t.bracketMatchId??null,this.sim.startDivisionPlusFootball(t.allTeams,t.title)):t.rules==="football"?(t.bracketMatchId&&(this.bracket.activeMatchId=t.bracketMatchId),this.sim.startFootballMatch(t.sideATeams,t.sideBTeams,t.sideAName,t.sideBName,t.sideAColor,t.sideBColor,this.footballFormat,!!t.isNeutralSite,e)):(t.bracketMatchId&&(this.bracket.activeMatchId=t.bracketMatchId),this.sim.startGauntletMatch(t.sideATeams,t.sideBTeams,t.roundNumber,t.sideAName,t.sideBName,t.sideAColor,t.sideBColor)),this.renderHud())}startQuickFootball(){W.unlock();const e=ke.find(n=>n.id===this.favoriteTeamId)??ke[0];let t=ke.find(n=>n.id===this.footballOpponentId&&n.id!==e.id);t||(t=ke.find(n=>n.conference===e.conference&&n.division===e.division&&n.id!==e.id)??ke[1],this.footballOpponentId=t.id),this.openVsPage({sourceMode:"football",title:`FOOTBALL ARCADE @ ${e.stadiumName.toUpperCase()}`,subtitle:`Home-Field Modifier: ${e.homeModifier.name} (${Math.round(e.homeFanRatio*100)}% Home Crowd) • Real 2026 Players, Blind Refs, Limb Trauma & Weird Halftime Show!`,sideAName:e.name,sideBName:t.name,sideAColor:e.primaryColor,sideBColor:t.primaryColor,sideATeams:[e],sideBTeams:[t],rules:"football",canToggleRules:!0,roundNumber:1,isNeutralSite:!1})}startChaos4Mode(){W.unlock();const e=ke.find(a=>a.id===this.favoriteTeamId)??ke[0],t=ke.filter(a=>a.conference===e.conference&&a.division===e.division&&a.id!==e.id),n=[e,...t].slice(0,4);this.openVsPage({sourceMode:"chaos4",title:`4-TEAM CHAOS FOOTBALL: ${e.conference} ${e.division.toUpperCase()}`,subtitle:"ALL 4 FRANCHISES ON ONE FIELD AT ONCE WITH TWO LIVE SLIPPERY 3D FOOTBALLS! First team to 21 pts wins!",sideAName:"4 TEAMS",sideBName:"2 BALLS",sideAColor:n[0].primaryColor,sideBColor:n[1].primaryColor,sideATeams:n,sideBTeams:[],allTeams:n,rules:"football",canToggleRules:!1,roundNumber:1,isNeutralSite:!0})}startDivisionBracket(){W.unlock(),this.bracket.startNew(ke),this.sim.paused=!0,this.modalState="bracket",this.renderHud()}startHalvingGauntlet(){W.unlock();const e=this.gauntlet.startNew(ke);this.openVsPage({sourceMode:"gauntlet",title:e.title,subtitle:e.subtitle,sideAName:e.sideAName,sideBName:e.sideBName,sideAColor:e.sideAColor,sideBColor:e.sideBColor,sideATeams:e.sideATeams,sideBTeams:e.sideBTeams,rules:"football",canToggleRules:!0,roundNumber:e.roundNumber})}startRoyalRumbleVs(){W.unlock(),this.openVsPage({sourceMode:"rumble",title:"32-MASCOT ROYAL RUMBLE",subtitle:"All 32 franchises brawl simultaneously inside a shrinking Red Zone! Click any team below to inspect their 10-move pool & insane facts.",sideAName:"ALL 32 NFL TEAMS",sideBName:"",sideAColor:"#1E293B",sideBColor:"#1E293B",sideATeams:ke,sideBTeams:[],allTeams:ke,rules:"brawl",canToggleRules:!1,roundNumber:1})}openBracketMatchVs(e){var t,n,a,s;if(this.bracket.isMatchPlayable(e))if(e.stage==="division")this.openVsPage({sourceMode:"bracket",title:`${e.title.toUpperCase()} (4-GOAL + ARENA)`,subtitle:`4 FULL 7-PLAYER TEAMS (28 players) on a Plus-Sign (+) field! All 4 squads start near center scrambling for the middle ball — score in your team's end zone (W: ${(t=e.teams[0])==null?void 0:t.id} • E: ${(n=e.teams[1])==null?void 0:n.id} • N: ${(a=e.teams[2])==null?void 0:a.id} • S: ${(s=e.teams[3])==null?void 0:s.id})! First to 21 pts wins the Division Crown!`,sideAName:`${e.conference} ${e.division}`,sideBName:"4 GOALS (+)",sideAColor:e.teams[0].primaryColor,sideBColor:e.teams[1].primaryColor,sideATeams:e.teams,sideBTeams:[],allTeams:e.teams,rules:"football",canToggleRules:!1,roundNumber:1,bracketMatchId:e.id,isNeutralSite:!0});else{const o=e.teams[0],r=e.teams[1],l=e.stage==="superbrawl";this.openVsPage({sourceMode:"bracket",title:`${e.stageLabel}: ${o.city} vs ${r.city}`,subtitle:l?"🏟️ NEUTRAL-SITE SUPER BRAWL CHAMPIONSHIP — Zero Home-Field Advantage! 50/50 Crowd Split!":`Hosted at ${o.stadiumName} (${o.homeModifier.name}) — Winner advances in the NFL Playoffs!`,sideAName:o.name,sideBName:r.name,sideAColor:o.primaryColor,sideBColor:r.primaryColor,sideATeams:[o],sideBTeams:[r],rules:this.preferredPlayoffRules,canToggleRules:!0,roundNumber:e.stage==="superbrawl"?5:e.stage==="conference"?4:3,bracketMatchId:e.id,isNeutralSite:l})}}handleMatchEnd(e){var s;this.lastResult=e;const t=((s=this.pendingMatch)==null?void 0:s.sourceMode)??this.sim.mode;if(t==="rumble"||t==="football"||t==="chaos4"){const o=e.winnerTeam??e.mvpTeam;this.modalState="champion",W.championshipFanfare(o.name),this.renderHud();return}if(t==="bracket"&&this.bracket.activeMatchId){const o=this.bracket.getMatch(this.bracket.activeMatchId);if(o){const r=e.winnerSide==="FFA"?e.winnerTeam??e.mvpTeam:e.winnerSide==="A"?o.teams[0]:o.teams[1]??e.mvpTeam;this.bracket.recordWinner(o.id,r,e.scoreSummary??(e.winMethod==="TOUCHDOWN"?"Touchdown Win":"Knockout Win"))}this.bracket.activeMatchId=null,this.bracket.champion?(this.modalState="champion",W.championshipFanfare(this.bracket.champion.name)):this.modalState="bracket",this.renderHud();return}const{nextRound:n,champion:a}=this.gauntlet.recordWinner(e.winnerSide==="B"?"B":"A",e.winMethod,e.mvpTeam);a?(this.modalState="champion",W.championshipFanfare(a.name)):n&&(this.modalState="round_end"),this.renderHud()}async runRealBracketSim(e,t=""){if(!this.bracket.isMatchPlayable(e))return null;this.fastSimStatus=`${t}Simulating REAL match: ${e.title}...`,this.fastSimLiveScore="Starting engine...",this.renderHud();const n=await this.sim.runFastMatchAsync(()=>{if(e.stage==="division")this.sim.startDivisionPlusFootball(e.teams,e.title);else{const s=e.teams[0],o=e.teams[1],r=e.stage==="superbrawl";this.preferredPlayoffRules==="football"?this.sim.startFootballMatch([s],[o],s.name,o.name,s.primaryColor,o.primaryColor,this.footballFormat,r,!0):this.sim.startGauntletMatch([s],[o],e.stage==="superbrawl"?5:e.stage==="conference"?4:3,s.name,o.name,s.primaryColor,o.primaryColor)}},()=>{var r,l;let s="";if(this.sim.isChaos4Mode&&this.sim.fbState.chaosScores)s=this.sim.fbState.chaosScores.map(c=>`${c.teamId} ${c.score}`).join(" • ");else if(this.sim.isFootballRules){const c=e.teams[0],d=e.teams[1];s=`${this.sim.fbState.format==="quarters"?`Q${Math.min(4,this.sim.fbState.quarter)} `:""}${(c==null?void 0:c.id)??"A"} ${this.sim.fbState.scoreA} - ${this.sim.fbState.scoreB} ${(d==null?void 0:d.id)??"B"}`}else{const c=this.sim.units.filter(u=>u.alive&&!u.isSummon&&u.side==="A").length,d=this.sim.units.filter(u=>u.alive&&!u.isSummon&&u.side==="B").length;s=`${((r=e.teams[0])==null?void 0:r.id)??"A"} (${c}) vs ${((l=e.teams[1])==null?void 0:l.id)??"B"} (${d})`}this.fastSimLiveScore=s;const o=document.getElementById("fast-sim-live-score");o&&(o.textContent=s)}),a=n.winnerSide==="FFA"?n.winnerTeam??n.mvpTeam:n.winnerSide==="A"?e.teams[0]:e.teams[1]??n.mvpTeam;return this.bracket.recordWinner(e.id,a,n.scoreSummary??`${a.id} Win`),n}async simBracketMatchReal(e){var n,a,s,o;if(this.isFastSimming)return;const t=this.bracket.getMatch(e);if(!(!t||!this.bracket.isMatchPlayable(t))){W.unlock(),this.isFastSimming=!0;try{const r=await this.runRealBracketSim(t);this.bracket.champion&&r&&(this.lastResult=r,this.pendingMatch={sourceMode:"bracket",title:"SUPER BRAWL CHAMPIONSHIP",subtitle:"",sideAName:((n=t.teams[0])==null?void 0:n.name)??"",sideBName:((a=t.teams[1])==null?void 0:a.name)??"",sideAColor:((s=t.teams[0])==null?void 0:s.primaryColor)??"#000",sideBColor:((o=t.teams[1])==null?void 0:o.primaryColor)??"#000",sideATeams:t.teams[0]?[t.teams[0]]:[],sideBTeams:t.teams[1]?[t.teams[1]]:[],rules:this.preferredPlayoffRules,canToggleRules:!1,roundNumber:5,isNeutralSite:!0},this.modalState="champion",W.championshipFanfare(this.bracket.champion.name))}finally{this.isFastSimming=!1,this.fastSimStatus="",this.fastSimLiveScore="",this.renderHud()}}}async simBracketStageReal(){var o,r,l,c;if(this.isFastSimming)return;const e=this.bracket.getNextPlayableMatch();if(!e)return;W.unlock();const t=e.stage,n=this.bracket.matches.filter(d=>d.stage===t&&this.bracket.isMatchPlayable(d));if(n.length===0)return;this.isFastSimming=!0;let a=null,s=n[0];try{for(let d=0;d<n.length;d++)s=n[d],a=await this.runRealBracketSim(n[d],`(${d+1}/${n.length}) `);this.bracket.champion&&a&&(this.lastResult=a,this.pendingMatch={sourceMode:"bracket",title:"SUPER BRAWL CHAMPIONSHIP",subtitle:"",sideAName:((o=s.teams[0])==null?void 0:o.name)??"",sideBName:((r=s.teams[1])==null?void 0:r.name)??"",sideAColor:((l=s.teams[0])==null?void 0:l.primaryColor)??"#000",sideBColor:((c=s.teams[1])==null?void 0:c.primaryColor)??"#000",sideATeams:s.teams[0]?[s.teams[0]]:[],sideBTeams:s.teams[1]?[s.teams[1]]:[],rules:this.preferredPlayoffRules,canToggleRules:!1,roundNumber:5,isNeutralSite:!0},this.modalState="champion",W.championshipFanfare(this.bracket.champion.name))}finally{this.isFastSimming=!1,this.fastSimStatus="",this.fastSimLiveScore="",this.renderHud()}}renderUnitOverlays(){var d;const e=this.sim.activeChant&&this.modalState==="none"?this.sim.activeChant.text:"",t=((d=this.sim.activeChant)==null?void 0:d.color)??"#000",n=(this.sim.isFootballRules||this.sim.isChaos4Mode)&&this.sim.fbState.phaseBanner&&this.modalState==="none"?this.sim.fbState.phaseBanner:"",a=`${e}|${t}|${n}`;if(a!==this.lastBannerSig){this.lastBannerSig=a;let u="";e&&(u+=`<div class="chant-banner" style="background:${t}">📢 ${e}</div>`),n&&(u+=`<div class="fb-phase-banner">${n}</div>`),this.bannerLayerEl.innerHTML=u}const s=this.sim.sidelineActors.find(u=>u.kind==="ref");if(s&&s.calloutTimer>0&&s.calloutText&&this.modalState==="none"){const u=this.stadium.worldToScreen(s.x,2.8,s.z);u.visible?(this.refTagEl.style.display="flex",this.refTagEl.style.left=`${u.x.toFixed(1)}px`,this.refTagEl.style.top=`${u.y.toFixed(1)}px`,this.refTagEl.dataset.txt!==s.calloutText&&(this.refTagEl.dataset.txt=s.calloutText,this.refTagEl.innerHTML=`<div class="speech-bubble" style="border-color:#FFE600;background:#FEF9C3">${s.calloutText}</div>`)):this.refTagEl.style.display="none"}else this.refTagEl.style.display="none";const o=this.sim.units.filter(u=>u.alive),r=o.filter(u=>u.calloutTimer>0&&u.calloutText).sort((u,p)=>p.calloutTimer-u.calloutTimer).slice(0,6),l=new Set(r.map(u=>u.uid)),c=new Set;for(const u of o){const p=this.sim.football.carrierUid===u.uid||this.sim.extraBalls.some(S=>S.carrierUid===u.uid);if(!(!u.isSummon&&(this.sim.isPlusDivisionMode?!u.isMini||p||u.uid===this.sim.selectedUid:!u.isMini||u.hp<u.maxHp||p||this.sim.isFootballRules||this.sim.isChaos4Mode))&&!l.has(u.uid))continue;const b=u.bigHeadTimer>0?1.4:0,x=(u.isSummon?1.8:u.useHumanSprite?2.85:u.isMini?2.1:3.25)+b,h=this.stadium.worldToScreen(u.x,u.y+u.pileupStackY+x,u.z);if(!h.visible)continue;c.add(u.uid);const f=Math.max(0,Math.min(100,Math.round(u.hp/u.maxHp*100))),C=Math.max(0,Math.min(100,Math.round(u.stability))),M=[];u.uid===this.sim.controlledUid?M.push("🎮"):u.team.id===this.favoriteTeamId&&!u.isMini&&M.push("⭐"),p&&M.push("🏈"),u.injuries.head>0&&M.push("🧠"),u.injuries.legs>0&&M.push("🦵"),u.injuries.arms>0&&M.push("🩹"),u.flippedTimer>0&&M.push("🙃"),u.invertedTimer>0&&M.push("🔄"),u.bigHeadTimer>0&&M.push("🗿"),u.bleedTimer>0&&M.push("🩸"),u.koTimer>0?M.push("💥KO"):u.flagRooted?M.push("🚩"):u.stunTimer>0&&M.push("💫");const E=l.has(u.uid)?u.calloutText:"",B=u.playerName.split(" ").slice(-1)[0]??u.team.id,L=(this.sim.isFootballRules||this.sim.isChaos4Mode)&&u.role!=="NONE"?`${B} #${u.jerseyNumber}`:!u.isMini&&!u.isSummon?u.team.id:"",A=`${E}|${u.calloutColor}|${M.join("")}|${f}|${p?C:""}|${L}|${this.sim.isFootballRules}`;let H=this.unitTagMap.get(u.uid);if(!H){const S=document.createElement("div");S.className="unit-tag",this.overlayEl.appendChild(S),H={el:S,sig:""},this.unitTagMap.set(u.uid,H)}if(H.el.style.left=`${h.x.toFixed(1)}px`,H.el.style.top=`${h.y.toFixed(1)}px`,H.sig!==A){H.sig=A;const S=f<30?"low":f<60?"mid":"",v=E?`<div class="speech-bubble" style="border-color:${u.calloutColor}">${E}</div>`:"",P=!this.sim.isFootballRules&&!this.sim.isChaos4Mode?`<div class="unit-hp-wrap ${u.isMini?"mini":""}"><div class="unit-hp-fill ${S}" style="width:${f}%"></div></div>`:p&&C<100?`<div class="unit-hp-wrap"><div class="unit-hp-fill mid" style="width:${C}%"></div></div>`:"";H.el.innerHTML=`
          ${v}
          ${M.length?`<div class="unit-badges">${M.join("")}</div>`:""}
          ${P}
          ${L?`<div class="unit-name-pill">${L}</div>`:""}
        `}}for(const[u,p]of this.unitTagMap.entries())c.has(u)||(p.el.remove(),this.unitTagMap.delete(u))}updateLiveHudNumbers(){const e=document.getElementById("hud-count-a"),t=document.getElementById("hud-count-b"),n=document.getElementById("hud-clock"),a=document.getElementById("hud-round-sub"),s=document.getElementById("hud-feed-list"),o=document.getElementById("chyron-tag"),r=document.getElementById("chyron-text");if(this.sim.isChaos4Mode&&this.sim.fbState.chaosScores){const l=document.getElementById("chaos-score-strip"),c=["W","E","N","S"];if(l&&(l.innerHTML=this.sim.fbState.chaosScores.map((d,u)=>`<div class="side-pill" style="background:${d.color}"><span>${this.sim.isPlusDivisionMode?`${c[u]??""} `:""}${d.teamId}</span><span class="side-count">${d.score}</span></div>`).join("")),n){const d=Math.ceil(this.sim.fbState.clockRemaining);n.textContent=this.sim.isPlusDivisionMode&&d<=0?"OT":`${Math.floor(d/60)}:${String(d%60).padStart(2,"0")}`}}else if(this.sim.isFootballRules){const l=this.sim.fbState;if(e&&(e.textContent=`${l.possession==="A"?"🏈 ":""}${l.scoreA}`),t&&(t.textContent=`${l.possession==="B"?"🏈 ":""}${l.scoreB}`),n){const c=Math.ceil(l.clockRemaining),d=l.format==="quarters"?l.quarter<=4?`Q${l.quarter} `:"OT ":"";n.textContent=`${d}${Math.floor(c/60)}:${String(c%60).padStart(2,"0")}`}if(a){const c=["1ST","2ND","3RD","4TH"][Math.min(3,l.down-1)],d=l.isNeutralSite?"NEUTRAL DOME":l.stadiumName.toUpperCase();a.textContent=`${c} & ${l.yardsToGo} • ${l.ballOnYard} YD • ${d}`}}else if(this.sim.mode==="gauntlet"){const l=this.sim.units.filter(d=>d.alive&&!d.isSummon&&d.side==="A").length,c=this.sim.units.filter(d=>d.alive&&!d.isSummon&&d.side==="B").length;if(e&&(e.textContent=String(l)),t&&(t.textContent=String(c)),n){const d=Math.floor(this.sim.matchTime);n.textContent=`${Math.floor(d/60)}:${String(d%60).padStart(2,"0")}`}}else{const l=new Set(this.sim.units.filter(c=>c.alive&&!c.isSummon).map(c=>c.faction));if(e&&(e.textContent=`${l.size} TEAMS`),t&&(t.textContent=`RING ${Math.round(this.sim.rumbleRadius)}yd`),n){const c=Math.floor(this.sim.matchTime);n.textContent=`${Math.floor(c/60)}:${String(c%60).padStart(2,"0")}`}}if(o&&r&&(o.textContent=this.chyron.tag,r.textContent=this.chyron.text),s&&(s.innerHTML=this.feed.slice(0,12).map(l=>`<div class="feed-item" style="border-left-color:${l.color}">${l.text}</div>`).join("")),this.sim.selectedUid!==null){const l=this.sim.units.find(c=>c.uid===this.sim.selectedUid);if(l){const c=(d,u)=>{const p=document.getElementById(d);p&&(p.textContent=u)};c("insp-hp",`${Math.ceil(l.hp)}/${l.maxHp}`),c("insp-stam",`${Math.round(l.stamina)}%`),c("insp-stab",`${Math.round(l.stability)}%`),c("insp-eva",`${Math.round(this.sim.getEvasionChance(l)*100)}%`),c("insp-head",l.injuries.head===0?"OK":l.injuries.head===1?"Rattled":"CONCUSSED"),c("insp-arms",l.injuries.arms===0?"OK":l.injuries.arms===1?"Sprained":"BUTTERFINGERS"),c("insp-legs",l.injuries.legs===0?"OK":l.injuries.legs===1?"Limping":"MANGLED"),l.abilityCds.forEach((d,u)=>{c(`insp-cd-${u}`,d<=.05?"READY":`${d.toFixed(1)}s`)})}}if(this.sim.controlledUid!==null){const l=this.sim.units.find(c=>c.uid===this.sim.controlledUid);!l||!l.alive?(this.sim.controlledUid=null,this.renderHud()):l.abilityCds.forEach((c,d)=>{const u=document.getElementById(`ab-slot-${d}`),p=document.getElementById(`ab-cd-${d}`);u&&p&&(c<=.05?(u.classList.add("ready"),p.textContent="READY"):(u.classList.remove("ready"),p.textContent=`${c.toFixed(1)}s`))})}}renderHud(){var x;const e=this.pendingMatch,t=this.sim.isFootballRules,n=this.sim.isChaos4Mode,a=this.sim.mode==="gauntlet"&&!t,s=t||a?(e==null?void 0:e.sideAName)??"HOME":this.sim.isDivisionFourWay?"DIVISION":"RUMBLE",o=t||a?(e==null?void 0:e.sideBName)??"AWAY":"STORM",r=t||a?(e==null?void 0:e.sideAColor)??"#00338D":"#1E293B",l=t||a?(e==null?void 0:e.sideBColor)??"#A71930":"#7F1D1D",c=(e==null?void 0:e.title)??(t?"D.A.F.T. ARCADE":"D.A.F.T."),d=t?`CLICK ANY PLAYER LIVE TO INSPECT • ${this.sim.fbState.stadiumName.toUpperCase()}`:this.sim.isPlusDivisionMode?"➕ 4 FULL TEAMS • 4 GOALS (W/E/N/S) • CENTER SCRAMBLE • FIRST TO 21":n?"4 TEAMS • 2 SLIPPERY 3D FOOTBALLS • FIRST TO 21":"Click ANY player live or paused to inspect!",u=this.sim.selectedUid!==null?this.sim.units.find(h=>h.uid===this.sim.selectedUid)??null:null,p=this.sim.controlledUid!==null?this.sim.units.find(h=>h.uid===this.sim.controlledUid&&h.alive)??null:null,_=t&&(this.sim.fbState.playPhase==="intro_home"||this.sim.fbState.playPhase==="intro_away")&&this.modalState==="none",b=t&&this.sim.fbState.playPhase==="halftime"&&this.modalState==="none";this.modalState==="champion"?W.setMusicMode("victory"):this.modalState==="none"&&!this.sim.paused&&!(this.sim.isFootballRules&&this.sim.fbState.playPhase==="halftime")?W.setMusicMode("gameplay"):W.setMusicMode("none"),this.hudRoot.innerHTML=`
      ${this.isFullscreen?"":'<button class="fullscreen-pill" id="btn-fullscreen" title="Enter Fullscreen">⛶ Fullscreen</button>'}
      <div class="top-bar ${this.isFullscreen?"":"with-fs-pad"}">
        <div class="scorebug">
          <div class="brand-chip" data-action="home" title="D.A.F.T. — Dumb American Football Tool (Main Menu)">🏈 D.A.F.T.</div>
          ${n?'<div class="chaos-score-strip" id="chaos-score-strip"></div>':`
                <div class="side-pill" style="background:${r}">
                  <span>${s}</span>
                  <span class="side-count" id="hud-count-a">0</span>
                </div>
                <span class="vs-badge">VS</span>
                <div class="side-pill" style="background:${l}">
                  <span>${o}</span>
                  <span class="side-count" id="hud-count-b">0</span>
                </div>
              `}
          <div class="round-meta">
            <span class="round-title">${c.length>30?c.slice(0,29)+"…":c} • <span id="hud-clock">0:00</span></span>
            <span class="round-sub" id="hud-round-sub">${d}</span>
          </div>
        </div>

        <div class="controls-bar">
          <button class="btn ${this.sim.paused?"active":""}" id="btn-pause">${this.sim.paused?"▶":"⏸"}</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===.05?"active":""}" data-speed="0.05">.05x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===.1?"active":""}" data-speed="0.1">.1x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===.25?"active":""}" data-speed="0.25">.25x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===.5?"active":""}" data-speed="0.5">.5x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===1?"active":""}" data-speed="1">1x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===2?"active":""}" data-speed="2">2x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===5?"active":""}" data-speed="5">5x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===10?"active":""}" data-speed="10">10x</button>
          <button class="btn speed-btn ${this.sim.speedMultiplier===20?"active":""}" data-speed="20">20x</button>
          <button class="btn ${this.stadium.cameraMode==="third_person"?"active":""}" id="btn-cam" title="Switch Camera Angle (Hotkey: C)">${$f[this.stadium.cameraMode]}</button>
          ${((x=this.pendingMatch)==null?void 0:x.sourceMode)==="bracket"?'<button class="btn" id="btn-open-bracket">🏆</button>':""}
          <button class="btn" id="btn-codex">📖 Vault</button>
          <button class="btn ${W.musicMuted?"":"active"}" id="btn-music" title="Toggle Background Music">${W.musicMuted?"🎵✕":"🎵"}</button>
          <button class="btn ${W.voiceMuted?"":"active"}" id="btn-voice" title="Toggle Announcer Voice">${W.voiceMuted?"🗣️✕":"🗣️"}</button>
          <button class="btn ${W.muted?"":"active"}" id="btn-mute" title="Mute All Audio">${W.muted?"🔇":"🔊"}</button>
        </div>
      </div>

      ${u?this.renderFullInspectorCard(u):""}

      <div class="feed-panel">
        <div class="feed-header">
          <span>📺 LIVE PLAY-BY-PLAY</span>
          <span>${n?"4-TEAM":t?"FOOTBALL":"CHAOS"}</span>
        </div>
        <div class="feed-list" id="hud-feed-list"></div>
      </div>

      ${p?this.renderPlayerBar(p):""}

      ${_?this.renderOnFieldIntroCard():""}

      ${b?`<div class="halftime-bar">
              <div>
                <div style="font-family:'Bangers';font-size:24px;color:#facc15;letter-spacing:1px;">🕺 UNHINGED D.A.F.T. HALFTIME SHOW — LIVE FROM MIDFIELD 🪩</div>
                <div style="font-size:11.5px;color:#fbcfe8;">Mascots & cheerleaders are hitting the worst emotes imaginable under disco spotlights (no cap)...</div>
              </div>
              <button class="btn primary" id="btn-skip-halftime">⏭️ Skip to Q3</button>
            </div>`:""}

      ${this.sim.paused&&this.modalState==="none"?`<div class="pause-menu-bar">
              <span style="color:#facc15;font-weight:800;">⏸ PAUSED (LOCK IN)</span>
              <span style="color:#94a3b8;font-size:11.5px;">Click any victim to inspect their trauma</span>
              <button class="btn green" id="btn-pause-resume">▶ Resume (P)</button>
              <button class="btn active" id="btn-pause-restart">🔄 Restart Match</button>
              <button class="btn danger" data-action="home">🏠 Main Menu</button>
            </div>`:""}

      <div class="chyron">
        <div class="chyron-live"><span class="live-dot"></span>D.A.F.T. NEWS</div>
        <div class="chyron-tag" id="chyron-tag">${this.chyron.tag}</div>
        <div class="chyron-text" id="chyron-text">${this.chyron.text}</div>
      </div>

      ${this.renderModal()}
    `,this.bindHudEvents(),this.updateLiveHudNumbers()}renderOnFieldIntroCard(){const e=this.sim.fbState.playPhase==="intro_home",t=e?this.sim.homeTeam:this.sim.awayTeam;if(!t)return"";const n=t.insaneFacts[Math.floor(Math.random()*t.insaneFacts.length)]??t.originStory,a=this.sim.fbState.isNeutralSite;return`
      <div class="intro-broadcast-card" style="border-color:${t.primaryColor}">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <img src="${It(t)}" style="width:76px;height:76px;background:rgba(255,255,255,0.08);border-radius:14px;border:2px solid ${t.primaryColor};" />
          <div style="flex:1;min-width:240px;">
            <div style="font-size:11px;font-weight:800;color:${e?"#38bdf8":"#f87171"};letter-spacing:1px;">
              ${e?a?"🏟️ NEUTRAL-SITE FINALIST #1":`🏟️ INTRODUCING HOME TEAM @ ${t.stadiumName.toUpperCase()} (${Math.round(t.homeFanRatio*100)}% HOME CROWD)`:"✈️ INTRODUCING THE AWAY TEAM"}
            </div>
            <div style="font-family:'Bangers';font-size:34px;color:#facc15;letter-spacing:1.2px;line-height:1.05;">
              ${t.city.toUpperCase()} ${t.name.toUpperCase()} — "${t.easyChant}"
            </div>
            <div style="font-size:12px;color:#cbd5e1;margin-top:3px;">
              ${e&&!a?`<b>Home-Field Edge (${t.homeModifier.name}):</b> ${t.homeModifier.description}<br/>`:""}
              <b>🤯 Insane Fact:</b> ${n}
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
            <div style="font-size:11px;color:#94a3b8;font-weight:700;">STR ${t.stats.STR.value} • DEX ${t.stats.DEX.value} • INT ${t.stats.INT.value} • CHAOS ${t.stats.CHAOS.value}</div>
            <button class="btn primary" id="btn-skip-intro">⏭️ Skip Intro → Kickoff</button>
          </div>
        </div>
      </div>
    `}renderFullInspectorCard(e){const t=e.team,n=this.sim.controlledUid===e.uid,a=e.useHumanSprite?Zo(t,e.playerSpec,{tired:e.stamina<38,head:e.injuries.head,arms:e.injuries.arms,legs:e.injuries.legs,dead:!e.alive||e.koTimer>0}):It(t,e.alive?"normal":"ko");return`
      <div class="inspector-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span style="font-size:10.5px;font-weight:800;color:${this.sim.paused?"#facc15":"#22c55e"};letter-spacing:0.6px;">
            ${this.sim.paused?"⏸ PAUSED SCOUTING REPORT":"🟢 LIVE PLAYER INSPECTOR"}
          </span>
          <button class="btn" style="padding:2px 7px;font-size:11px;" id="btn-close-inspector">✕</button>
        </div>
        <div class="inspector-top">
          <img src="${a}" alt="${e.playerName}" />
          <div>
            <div style="font-family:'Chakra Petch';font-weight:800;font-size:16px;color:#facc15">${e.playerName} <span style="color:#94a3b8;font-size:12px;">#${e.jerseyNumber}</span></div>
            <div style="font-size:11px;color:#cbd5e1">${t.city} ${t.name}${e.role!=="NONE"?` • ${e.role}`:""}</div>
            <div style="font-size:11px;margin-top:2px;color:#94a3b8;">HP: <b style="color:#fff" id="insp-hp">${Math.ceil(e.hp)}/${e.maxHp}</b> • KOs: <b style="color:#fff">${e.kills}</b></div>
          </div>
        </div>

        <div class="meter-row">
          <div class="meter-box">Stamina<strong id="insp-stam">${Math.round(e.stamina)}%</strong></div>
          <div class="meter-box">Stability<strong style="color:#facc15" id="insp-stab">${Math.round(e.stability)}%</strong></div>
          <div class="meter-box">Evasion<strong style="color:#22c55e" id="insp-eva">${Math.round(this.sim.getEvasionChance(e)*100)}%</strong></div>
        </div>

        <div class="injury-grid">
          <div class="injury-box ${e.injuries.head===2?"mangled":e.injuries.head===1?"hurt":""}">
            🧠 Head<div id="insp-head">${e.injuries.head===0?"OK":e.injuries.head===1?"Rattled":"CONCUSSED"}</div>
          </div>
          <div class="injury-box ${e.injuries.arms===2?"mangled":e.injuries.arms===1?"hurt":""}">
            🩹 Arms<div id="insp-arms">${e.injuries.arms===0?"OK":e.injuries.arms===1?"Sprained":"BUTTERFINGERS"}</div>
          </div>
          <div class="injury-box ${e.injuries.legs===2?"mangled":e.injuries.legs===1?"hurt":""}">
            🦵 Legs<div id="insp-legs">${e.injuries.legs===0?"OK":e.injuries.legs===1?"Limping":"MANGLED"}</div>
          </div>
        </div>

        <div style="font-size:11px;color:#e2e8f0;background:rgba(255,255,255,0.05);padding:5px 8px;border-radius:7px;margin-bottom:6px;">
          <b>Player Bio:</b> ${e.playerBio}
        </div>

        ${e.alive&&!e.isSummon?`<button class="btn ${n?"danger":"green"}" style="width:100%;margin-bottom:8px;" id="btn-take-control">
                ${n?"Release Control (ESC)":"🎮 Take Control of This Player"}
              </button>`:""}

        <div style="font-family:'Chakra Petch';font-size:11.5px;font-weight:800;color:#facc15;margin:6px 0 5px;">
          ${e.playerName.toUpperCase()}'S ACTIVE MOVES (${e.abilities.length}):
        </div>
        <div style="display:flex;flex-direction:column;gap:5px;">
          ${e.abilities.map((s,o)=>{const r=e.abilityCds[o]??0;return`
                <div class="ability-card" style="border-left-color:${s.tintColor??t.primaryColor}">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong>[${o+1}] ${s.name}</strong>
                    <span class="prim-badge">${ai[s.primitive]}</span>
                  </div>
                  <div style="font-size:10px;color:#94a3b8;margin-bottom:2px;">CD: <span id="insp-cd-${o}">${r<=.05?"READY":`${r.toFixed(1)}s`}</span> • "${s.callout}"</div>
                  <div style="font-size:10.5px;color:#cbd5e1;line-height:1.3;">${s.fact}</div>
                </div>
              `}).join("")}
        </div>
      </div>
    `}renderPlayerBar(e){return`
      <div class="player-bar">
        <div style="font-size:10.5px;padding-right:6px;border-right:1px solid rgba(255,255,255,0.2);white-space:nowrap;">
          <div style="font-weight:800;color:#22c55e">🎮 PILOTING ${e.playerName}</div>
          <div style="color:#94a3b8">WASD • SPACE ${this.sim.isFootballRules?"Pass/Tackle":"Tackle/Pass"} • 1-5</div>
        </div>
        ${e.abilities.map((t,n)=>`
          <div class="ability-slot ${e.abilityCds[n]<=.05?"ready":""}" id="ab-slot-${n}" data-cast="${n}" title="${t.fact}">
            <span class="keycap">[${n+1}] ${ai[t.primitive].split(" ")[0]}</span>
            <span class="ab-name">${t.name}</span>
            <span class="ab-cd" id="ab-cd-${n}">${e.abilityCds[n]<=.05?"READY":e.abilityCds[n].toFixed(1)+"s"}</span>
          </div>
        `).join("")}
        <button class="btn danger" id="btn-release-control">Spectate</button>
      </div>
    `}renderTeamScoutingDetail(e,t=!1){return`
      <div class="codex-detail">
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <img src="${It(e)}" style="width:84px;height:84px;background:rgba(255,255,255,0.06);border-radius:14px;border:2px solid ${e.primaryColor};" />
          <div style="flex:1;min-width:240px;">
            <div style="font-family:'Bangers';font-size:30px;letter-spacing:1px;color:#facc15;">${e.city} ${e.name} — "${e.mascotName}" <span style="font-size:16px;color:#94a3b8;">(${e.conference} ${e.division})</span></div>
            <div style="font-size:11.5px;color:#38bdf8;font-weight:700;margin-top:2px;">
              🏟️ ${e.stadiumName} (${Math.round(e.homeFanRatio*100)}% Home Crowd) • 📣 "${e.easyChant}" • ${Wf(e)}
            </div>
            <div style="font-size:11.5px;color:#86efac;font-weight:700;margin-top:3px;">
              📊 Real NFL Record (since ${e.realRecords.firstSeason}): <b>${e.realRecords.allTimeWins}-${e.realRecords.allTimeLosses}${e.realRecords.allTimeTies?`-${e.realRecords.allTimeTies}`:""}</b> (${e.realRecords.allTimeWinPct}) • Last 5-Yr Avg: <b>${e.realRecords.last5AvgWins}-${e.realRecords.last5AvgLosses}/yr</b> (${e.realRecords.last5Wins}-${e.realRecords.last5Losses})
            </div>
            <div style="font-size:11.5px;color:#fde68a;margin-top:3px;"><b>Home-Field Edge (${e.homeModifier.name}):</b> ${e.homeModifier.description}</div>
          </div>
          ${t?`<button class="btn ${this.favoriteTeamId===e.id?"active":""}" id="btn-set-fav-codex">
                  ${this.favoriteTeamId===e.id?"⭐ Rooted Team":"⭐ Root For This Team"}
                </button>`:""}
        </div>

        <div class="facts-vault">
          <div style="font-family:'Chakra Petch';font-size:11.5px;font-weight:800;color:#facc15;">🤯 INSANE FRANCHISE & CITY FACTS VAULT (${e.insaneFacts.length}):</div>
          <ul>
            ${e.insaneFacts.map(n=>`<li>${n}</li>`).join("")}
          </ul>
        </div>

        <div class="stat-grid" style="grid-template-columns:repeat(auto-fit,minmax(145px,1fr));margin-top:10px;">
          ${["STR","DEX","CON","INT","CHA","CHAOS"].map(n=>`
            <div class="stat-box">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span style="font-weight:800;color:#cbd5e1;">${n}</span>
                <strong style="font-size:14px;">${e.stats[n].value}/20</strong>
              </div>
              <div style="font-size:10px;color:#94a3b8;margin-top:2px;line-height:1.25;">${e.stats[n].reason}</div>
            </div>
          `).join("")}
        </div>

        <div style="font-family:'Chakra Petch';font-size:11.5px;font-weight:800;color:#38bdf8;margin-top:10px;">
          TEAM 10-MOVE CHAOS POOL (Includes 🧱 Walls, 🌪️ Wind Tunnels, 🎳 Rolling Hazards, ⚡ Turf Cracks & 🕶️ Illegal Cheap Shots):
        </div>
        <div class="ability-list">
          ${(e.movePool??e.abilities).map((n,a)=>`
            <div class="ability-card" style="border-left-color:${n.tintColor??e.primaryColor}">
              <strong>[${a+1}] ${n.name} <span class="prim-badge">${ai[n.primitive]}</span></strong>
              <div style="color:#fff;font-style:italic;margin-bottom:2px;font-size:11px;">"${n.callout}"</div>
              <div style="color:#cbd5e1;font-size:10.5px;line-height:1.3;">${n.fact}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `}renderModal(){var e,t;if(this.modalState==="none")return"";if(this.modalState==="title"){const n=ke.find(a=>a.id===this.favoriteTeamId)??ke[0];return`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;">
              <div>
                <div class="hero-title" style="letter-spacing:2px;">🏈 D.A.F.T.</div>
                <div class="hero-sub">
                  <b style="color:#facc15;">Dumb American Football Tool</b> — 32 Cursed Franchises, 4-Goal Plus-Sign Scrambles, Blind Refs, Limb Trauma & Scientifically Terrible Vibes!
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:10px;background:rgba(255,255,255,0.06);padding:7px 13px;border-radius:12px;border:1px solid rgba(250,204,21,0.4);">
                <img src="${It(n)}" style="width:52px;height:52px;" />
                <div>
                  <div style="font-size:10px;color:#facc15;font-weight:800;">LOCAL / FAVORITE PICK (⭐)</div>
                  <div style="font-family:'Chakra Petch';font-weight:700;font-size:15px;">${n.city} ${n.name}</div>
                  <div style="font-size:10px;color:#94a3b8;">🏟️ ${n.stadiumName}</div>
                </div>
              </div>
            </div>

            <!-- DEFAULT MAIN MODE: NFL DIVISION PLAYOFF BRACKET -->
            <div class="hero-default-mode" id="start-bracket">
              <div style="flex:1;min-width:260px;">
                <div style="font-family:'Chakra Petch';font-size:11px;font-weight:800;color:#fb923c;letter-spacing:1.2px;margin-bottom:3px;">
                  ★ DEFAULT D.A.F.T. MODE — CROWN YOUR FOREVER TEAM ★
                </div>
                <h2 style="font-family:'Bangers';font-size:34px;color:#facc15;letter-spacing:1.2px;margin:0 0 4px;">
                  🏆 NFL DIVISION PLAYOFF BRACKET
                </h2>
                <p style="font-size:13px;color:#e2e8f0;line-height:1.4;">
                  All 32 franchises enter; only <b>ONE</b> escapes with your undying loyalty. Begins with <b>4-Team Plus-Sign (➕) 4-Goal Center Scrambles</b> (28 real players fighting over 1 ball!) → Home-Field Playoffs → <b>Neutral-Site Super Brawl Championship</b>!
                </p>
              </div>
              <button class="btn primary" style="font-size:16px;padding:12px 22px;white-space:nowrap;">
                ▶ ENTER BRACKET
              </button>
            </div>

            <!-- SUBMENU BAR FOR OTHER MODES & SLIDESHOW -->
            <div class="submenu-bar">
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
                <button class="btn ${this.otherModesOpen?"active":""}" id="btn-toggle-other-modes">
                  ${this.otherModesOpen?"📂 Hide Other Modes ▴":"📂 Other Modes (Arcade / Chaos / Rumble / Gauntlet) ▾"}
                </button>
                <a class="btn" href="./slideshow.html" style="text-decoration:none;border-color:#fb923c;color:#fdba74;">
                  📽️ Launch Slideshow
                </a>
              </div>
              <button class="btn" id="open-codex-from-title">🤯 32-Team Unhinged Lore Vault</button>
            </div>

            ${this.otherModesOpen?`
                <div class="submenu-drawer">
                  <div class="mode-grid" style="margin-top:0;">
                    <div class="mode-card" id="start-football" style="border-color:rgba(250,204,21,0.5);background:rgba(250,204,21,0.07);">
                      <h3>🏈 FOOTBALL ARCADE (1v1)</h3>
                      <p>
                        7v7 real 2026 players, home-field modifiers, blind refs, limb trauma, on-field intros & unhinged disco halftime show!
                      </p>
                    </div>
                    <div class="mode-card" id="start-chaos4" style="border-color:rgba(56,189,248,0.45);background:rgba(56,189,248,0.07);">
                      <h3>🏟️💥 4-TEAM CHAOS FOOTBALL</h3>
                      <p>
                        All 4 division rivals on one field fighting over <b>TWO live slippery 3D footballs</b> at once! First to 21 wins!
                      </p>
                    </div>
                    <div class="mode-card" id="start-rumble">
                      <h3>⚔️ 32-MASCOT ROYAL RUMBLE</h3>
                      <p>
                        All 32 feral mascots trapped inside a shrinking Red Zone. No rules, only vibes.
                      </p>
                    </div>
                    <div class="mode-card" id="start-gauntlet-inline" style="border-color:rgba(248,113,113,0.45);">
                      <h3>🪓 16v16 HALVING GAUNTLET</h3>
                      <p>
                        AFC vs NFC (16v16) → winning conference betrays itself 8v8 → 4v4 → 2v2 → 1v1!
                      </p>
                    </div>
                  </div>
                </div>
                `:""}

            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:6px;">
              <span style="font-family:'Chakra Petch';font-weight:700;font-size:12px;color:#facc15;">
                PICK YOUR STARRED TEAM (⭐):
              </span>
            </div>

            <div class="team-picker-grid">
              ${ke.map(a=>`
                <div class="team-chip ${a.id===this.favoriteTeamId?"selected":""}" data-pick-fav="${a.id}">
                  <img src="${It(a)}" alt="${a.name}" />
                  <span>${a.id} ${a.name}</span>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `}if(this.modalState==="vs"&&this.pendingMatch){const n=this.pendingMatch,a=n.allTeams&&n.allTeams.length>0,s=o=>`
        <div class="team-chip ${this.vsInspectedTeam.id===o.id?"selected":""}" data-vs-team="${o.id}" style="width:94px;">
          <img src="${It(o)}" style="width:48px;height:48px;" />
          <span>${o.id} ${o.name}</span>
        </div>
      `;return`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <div style="font-size:11px;font-weight:800;color:#22c55e;letter-spacing:1px;">
                  ${n.isNeutralSite?"🏟️ NEUTRAL-SITE CHAMPIONSHIP • PRE-MATCH SCOUTING":"PRE-MATCH TALE OF THE TAPE"}
                </div>
                <div class="hero-title" style="font-size:36px;">${n.title}</div>
                <div class="hero-sub">${n.subtitle}</div>
              </div>
              <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
                ${n.canToggleRules?`<button class="btn ${n.rules==="football"?"active":""}" id="btn-toggle-rules-fb">🏈 Football</button>
                       <button class="btn ${n.rules==="brawl"?"active":""}" id="btn-toggle-rules-brawl">💥 Brawl</button>`:""}
                ${n.rules==="football"&&n.sourceMode!=="chaos4"?`<button class="btn ${this.footballFormat==="quarters"?"active":""}" id="btn-fmt-quarters">⏱️ 4 Quarters</button>
                       <button class="btn ${this.footballFormat==="first_to_21"?"active":""}" id="btn-fmt-21">🏆 First to 21</button>`:""}
                ${n.sourceMode==="football"?'<button class="btn" id="btn-swap-opponent">🎲 Random Opponent</button>':""}
                <button class="btn primary" id="btn-kickoff">🏈 KICKOFF!</button>
                <button class="btn" id="btn-vs-back">Back</button>
              </div>
            </div>

            ${a?`
                <div class="vs-side-box" style="margin:12px 0;">
                  <div class="vs-side-title" style="color:#facc15;">COMPETING FRANCHISES (CLICK ANY TEAM TO SCOUT)</div>
                  <div class="vs-roster-grid" style="max-height:170px;overflow-y:auto;">
                    ${n.allTeams.map(s).join("")}
                  </div>
                </div>
                `:`
                <div class="vs-arena">
                  <div class="vs-side-box" style="border-color:${n.sideAColor}">
                    <div class="vs-side-title" style="color:#38bdf8;">${n.isNeutralSite?n.sideAName:`🏠 HOME: ${n.sideAName}`}</div>
                    <div class="vs-roster-grid">${n.sideATeams.map(s).join("")}</div>
                  </div>
                  <div class="vs-center-bolt">VS</div>
                  <div class="vs-side-box" style="border-color:${n.sideBColor}">
                    <div class="vs-side-title" style="color:#f87171;">${n.isNeutralSite?n.sideBName:`✈️ AWAY: ${n.sideBName}`}</div>
                    <div class="vs-roster-grid">${n.sideBTeams.map(s).join("")}</div>
                  </div>
                </div>
                `}

            ${this.renderTeamScoutingDetail(this.vsInspectedTeam,!1)}
          </div>
        </div>
      `}if(this.modalState==="bracket"){const n=this.bracket.matches.filter(c=>c.stage==="division"),a=this.bracket.matches.filter(c=>c.stage==="divisional"),s=this.bracket.matches.filter(c=>c.stage==="conference"),o=this.bracket.matches.find(c=>c.stage==="superbrawl"),r=c=>{const d=this.bracket.isMatchPlayable(c);return`
          <div class="bracket-match-card ${d?"playable":c.winner?"done":""}">
            <div class="bm-title">
              <span>${c.title}${c.stage==="superbrawl"?" (NEUTRAL)":""}</span>
              ${c.scoreSummary?`<span style="color:#86efac">${c.scoreSummary}</span>`:""}
            </div>
            <div class="bm-teams">
              ${c.teams.length===0?'<span style="font-size:11px;color:#64748b;">TBD</span>':c.teams.map(u=>{var p;return`
                    <span class="bm-team-pill ${((p=c.winner)==null?void 0:p.id)===u.id?"winner":""}">
                      <img src="${It(u)}" />
                      ${u.id}${u.id===this.favoriteTeamId?"⭐":""}
                    </span>
                  `}).join("")}
            </div>
            ${d?`<div style="display:flex;gap:5px;">
                    <button class="btn active" style="flex:1;padding:4px 6px;font-size:11px;" data-watch-bracket="${c.id}" ${this.isFastSimming?"disabled":""}>📺 Watch / VS</button>
                    <button class="btn" style="padding:4px 7px;font-size:11px;" data-sim-bracket="${c.id}" ${this.isFastSimming?"disabled":""}>⚡ Sim</button>
                  </div>`:""}
          </div>
        `},l=this.bracket.getNextPlayableMatch();return`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
              <div>
                <div class="hero-title" style="font-size:36px;">🏆 D.A.F.T. — NFL DIVISION BRACKET</div>
                <div class="hero-sub">Dumb American Football Tool • 4-Goal Plus-Sign Division Scrambles → Home-Field Playoffs → Neutral Super Brawl!</div>
              </div>
              <div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">
                <button class="btn ${this.preferredPlayoffRules==="football"?"active":""}" id="btn-br-rules-fb">🏈 Football</button>
                <button class="btn ${this.preferredPlayoffRules==="brawl"?"active":""}" id="btn-br-rules-brawl">💥 Brawl</button>
                <button class="btn ${this.footballFormat==="quarters"?"active":""}" id="btn-fmt-quarters">⏱️ 4 Quarters</button>
                <button class="btn ${this.footballFormat==="first_to_21"?"active":""}" id="btn-fmt-21">🏆 First to 21</button>
                ${l?`<button class="btn primary" id="btn-br-next" ${this.isFastSimming?"disabled":""}>▶ Watch Next</button>
                       <button class="btn" id="btn-br-sim-stage" ${this.isFastSimming?"disabled":""}>${this.isFastSimming?"⚡ Simming...":"⚡ Sim Round"}</button>`:""}
                <button class="btn" data-action="home" ${this.isFastSimming?"disabled":""}>🏠 Main Menu</button>
              </div>
            </div>

            ${this.isFastSimming?`<div class="fast-sim-banner">
                    <div style="font-weight:800;color:#fff;">⚡ ${this.fastSimStatus}</div>
                    <div class="fast-sim-score" id="fast-sim-live-score">${this.fastSimLiveScore}</div>
                  </div>`:""}

            <div class="bracket-columns">
              <div><div class="bracket-col-title">1. Division Crowns • ➕ Map (8)</div>${n.map(r).join("")}</div>
              <div><div class="bracket-col-title">2. Divisional Playoffs (4)</div>${a.map(r).join("")}</div>
              <div><div class="bracket-col-title">3. Conference Titles (2)</div>${s.map(r).join("")}</div>
              <div><div class="bracket-col-title">4. Neutral Super Brawl (1)</div>${r(o)}</div>
            </div>
          </div>
        </div>
      `}if(this.modalState==="round_end"&&this.lastResult){const n=this.gauntlet.rounds[this.gauntlet.rounds.length-2],a=this.gauntlet.currentRound;return`
        <div class="modal-backdrop">
          <div class="modal-card" style="max-width:660px;text-align:center;">
            <div class="hero-title" style="font-size:42px;margin:4px 0;">${n.winner==="A"?n.sideAName:n.sideBName} ADVANCE!</div>
            <div style="margin:14px 0;padding:12px;border-radius:12px;background:rgba(250,204,21,0.08);border:1px solid rgba(250,204,21,0.35);">
              <div style="font-family:'Chakra Petch';font-weight:700;font-size:16px;color:#facc15;">UP NEXT: ${a.title}</div>
              <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">${a.subtitle}</div>
            </div>
            <button class="btn primary" id="btn-next-round-vs">👀 PREVIEW ROUND ${a.roundNumber} VS PAGE</button>
          </div>
        </div>
      `}if(this.modalState==="champion"&&this.lastResult){const n=((e=this.pendingMatch)==null?void 0:e.sourceMode)==="bracket"?this.bracket.champion??this.lastResult.mvpTeam:this.lastResult.winnerTeam??this.lastResult.mvpTeam,a=n.id===this.favoriteTeamId,s=((t=this.pendingMatch)==null?void 0:t.sourceMode)==="bracket",o=[n.primaryColor,n.secondaryColor,"#FACC15","#FF7A00","#FFFFFF","#38BDF8"];return`
        <div class="modal-backdrop champ-backdrop">
          <div class="champ-confetti-layer">${Array.from({length:72},(l,c)=>{const d=((c*13.7+c%5*4.3)%100).toFixed(1),u=(c*.17%3.2).toFixed(2),p=(2.6+c*.31%2.4).toFixed(2),_=((c%9-4)*28).toFixed(0),b=o[c%o.length],x=8+c%6,h=12+c%8;return`<span class="champ-confetti" style="left:${d}%;width:${x}px;height:${h}px;background:${b};animation-delay:${u}s;animation-duration:${p}s;--drift:${_}px;"></span>`}).join("")}</div>
          <div class="champ-firework" style="top:8%;left:8%;--fw-color:#FACC15;animation-delay:0s;"></div>
          <div class="champ-firework" style="top:10%;right:8%;--fw-color:#FF7A00;animation-delay:0.55s;"></div>
          <div class="champ-firework" style="bottom:12%;left:10%;--fw-color:${n.primaryColor};animation-delay:1.1s;"></div>
          <div class="champ-firework" style="bottom:10%;right:10%;--fw-color:${n.secondaryColor};animation-delay:1.55s;"></div>

          <div class="modal-card champ-card" style="border-color:${n.secondaryColor||"#FACC15"};">
            <div class="champ-sunburst"></div>
            <div class="champ-content">
              <div class="champ-banner-ribbon">
                🏆🎆 ${s?"D.A.F.T. SUPER BRAWL CHAMPIONS":"D.A.F.T. GRAND CHAMPION CROWNED"} 🎆🏆
              </div>

              <div style="margin-top:8px;">
                <div class="payson-popup">Payson's Favorite Football team</div>
              </div>

              <div class="champ-stage">
                <span class="champ-trophy-side">🏆</span>
                <div class="champ-mascot-wrap">
                  <span class="champ-crown">👑</span>
                  <img class="champ-mascot-img" src="${It(n)}" alt="${n.name}" />
                </div>
                <span class="champ-trophy-side right">🏆</span>
              </div>

              <div class="hero-title" style="font-size:52px;margin-bottom:4px;text-shadow:0 4px 0 #000, 0 0 28px ${n.primaryColor};">
                ${n.city.toUpperCase()} ${n.name.toUpperCase()}
              </div>

              ${this.lastResult.scoreSummary?`<div class="champ-score-pill">🏟️ FINAL SCORE: ${this.lastResult.scoreSummary}</div>`:""}

              <p style="font-size:15px;font-weight:700;color:#fde68a;margin:6px 0 8px;">
                ${a?"🎉🎆 ABSOLUTE CINEMA!! YOUR PICK WON IT ALL — HANG THE BANNER & CANCEL WORK TOMORROW!! 🎆🎉":`🎉 ${n.mascotName} cooked the entire league & hoisted the D.A.F.T. Trophy! 📣 "${n.easyChant.toUpperCase()}"`}
              </p>

              <div style="font-size:12.5px;background:rgba(0,0,0,0.42);border:1px solid rgba(250,204,21,0.3);padding:10px 14px;border-radius:10px;color:#e2e8f0;margin-bottom:16px;">
                <b>🤯 Champion Lore:</b> ${n.insaneFacts[Math.floor(Math.random()*n.insaneFacts.length)]??n.originStory}
              </div>

              <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
                <button class="btn active" id="btn-replay-fanfare">🎺 Replay Fanfare</button>
                <button class="btn primary" id="start-football">🏈 Football Rematch</button>
                <button class="btn primary" id="start-bracket">🏆 New NFL Bracket</button>
                <button class="btn primary" id="start-chaos4">🏟️💥 4-Team Chaos</button>
                <button class="btn" data-action="home">🏠 Main Menu</button>
              </div>
            </div>
          </div>
        </div>
      `}return this.modalState==="codex"?`
        <div class="modal-backdrop">
          <div class="modal-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:10px;flex-wrap:wrap;">
              <div class="hero-title" style="font-size:32px;">🤯 32-TEAM INSANE FACTS VAULT & CODEX</div>
              <div style="display:flex;gap:8px;">
                <button class="btn active" id="btn-random-codex">🎲 Random Team</button>
                <button class="btn danger" id="btn-close-codex">✕ Close</button>
              </div>
            </div>
            <div class="team-picker-grid" style="max-height:175px;overflow-y:auto;">
              ${ke.map(n=>`
                <div class="team-chip ${n.id===this.codexTeam.id?"selected":""}" data-codex-team="${n.id}">
                  <img src="${It(n)}" style="width:42px;height:42px;" />
                  <span>${n.id}</span>
                </div>
              `).join("")}
            </div>
            ${this.renderTeamScoutingDetail(this.codexTeam,!0)}
          </div>
        </div>
      `:""}bindHudEvents(){var e,t,n,a,s,o,r,l,c,d,u,p,_,b,x,h,f,C,M,E,B,L,A,H,S,v,P,X,z,Y,Z,O,te,V,ge,Ee,De,ze;(e=document.getElementById("btn-fullscreen"))==null||e.addEventListener("click",()=>{var ne,G;W.unlock(),document.fullscreenElement||(G=(ne=document.documentElement).requestFullscreen)==null||G.call(ne).catch(()=>{})}),(t=document.getElementById("btn-toggle-other-modes"))==null||t.addEventListener("click",()=>{W.unlock(),this.otherModesOpen=!this.otherModesOpen,this.renderHud()}),document.querySelectorAll('[data-action="home"]').forEach(ne=>{ne.addEventListener("click",()=>{this.sim.paused=!0,this.sim.selectedUid=null,this.stadium.clearIntroCamera(),this.stadium.setHalftimeDisco(!1),this.modalState="title",this.renderHud()})}),(n=document.getElementById("btn-skip-intro"))==null||n.addEventListener("click",()=>{this.sim.skipIntro(),this.renderHud()}),(a=document.getElementById("btn-skip-halftime"))==null||a.addEventListener("click",()=>{this.sim.skipHalftime(),this.renderHud()}),(s=document.getElementById("btn-pause-resume"))==null||s.addEventListener("click",()=>{this.sim.paused=!1,this.renderHud()}),(o=document.getElementById("btn-pause-restart"))==null||o.addEventListener("click",()=>{this.pendingMatch?this.launchPendingMatch(!0):this.startQuickFootball()}),(r=document.getElementById("btn-fmt-quarters"))==null||r.addEventListener("click",()=>{this.footballFormat="quarters",this.renderHud()}),(l=document.getElementById("btn-fmt-21"))==null||l.addEventListener("click",()=>{this.footballFormat="first_to_21",this.renderHud()}),(c=document.getElementById("btn-pause"))==null||c.addEventListener("click",()=>{this.sim.paused=!this.sim.paused,this.renderHud()}),document.querySelectorAll("[data-speed]").forEach(ne=>{ne.addEventListener("click",()=>{this.sim.speedMultiplier=parseFloat(ne.dataset.speed??"1"),this.renderHud()})}),(d=document.getElementById("btn-cam"))==null||d.addEventListener("click",()=>this.cycleCameraMode()),(u=document.getElementById("btn-music"))==null||u.addEventListener("click",()=>{W.unlock(),W.musicMuted=!W.musicMuted,this.renderHud()}),(p=document.getElementById("btn-voice"))==null||p.addEventListener("click",()=>{W.unlock(),W.voiceMuted=!W.voiceMuted,this.renderHud()}),(_=document.getElementById("btn-mute"))==null||_.addEventListener("click",()=>{W.unlock(),W.setMuted(!W.muted),this.renderHud()}),(b=document.getElementById("btn-replay-fanfare"))==null||b.addEventListener("click",()=>{var G,ee,de,ae;W.unlock(),W.setMuted(!1);const ne=((G=this.pendingMatch)==null?void 0:G.sourceMode)==="bracket"?this.bracket.champion??((ee=this.lastResult)==null?void 0:ee.mvpTeam):((de=this.lastResult)==null?void 0:de.winnerTeam)??((ae=this.lastResult)==null?void 0:ae.mvpTeam);ne&&W.championshipFanfare(ne.name),this.renderHud()}),(x=document.getElementById("btn-open-bracket"))==null||x.addEventListener("click",()=>{this.sim.paused=!0,this.modalState="bracket",this.renderHud()}),(h=document.getElementById("btn-codex"))==null||h.addEventListener("click",()=>{this.modalState!=="codex"&&(this.prevModalState=this.modalState),this.sim.paused=!0,this.modalState="codex",this.renderHud()}),(f=document.getElementById("open-codex-from-title"))==null||f.addEventListener("click",()=>{this.prevModalState="title",this.codexTeam=ke.find(ne=>ne.id===this.favoriteTeamId)??ke[0],this.modalState="codex",this.renderHud()}),(C=document.getElementById("btn-random-codex"))==null||C.addEventListener("click",()=>{this.codexTeam=ke[Math.floor(Math.random()*ke.length)],this.renderHud()}),(M=document.getElementById("btn-close-codex"))==null||M.addEventListener("click",()=>{this.modalState=this.prevModalState,this.modalState==="none"&&(this.sim.paused=!1),this.renderHud()}),(E=document.getElementById("start-bracket"))==null||E.addEventListener("click",()=>this.startDivisionBracket()),(B=document.getElementById("start-football"))==null||B.addEventListener("click",()=>this.startQuickFootball()),(L=document.getElementById("start-chaos4"))==null||L.addEventListener("click",()=>this.startChaos4Mode()),(A=document.getElementById("start-gauntlet-inline"))==null||A.addEventListener("click",ne=>{ne.stopPropagation(),this.startHalvingGauntlet()}),(H=document.getElementById("start-rumble"))==null||H.addEventListener("click",()=>this.startRoyalRumbleVs()),document.querySelectorAll("[data-pick-fav]").forEach(ne=>{ne.addEventListener("click",()=>{this.favoriteTeamId=ne.dataset.pickFav??"SEA",this.sim.favoriteTeamId=this.favoriteTeamId,this.renderHud()})}),document.querySelectorAll("[data-vs-team]").forEach(ne=>{ne.addEventListener("click",()=>{const G=ke.find(ee=>ee.id===ne.dataset.vsTeam);G&&(this.vsInspectedTeam=G,this.renderHud())})}),(S=document.getElementById("btn-kickoff"))==null||S.addEventListener("click",()=>this.launchPendingMatch(!1)),(v=document.getElementById("btn-vs-back"))==null||v.addEventListener("click",()=>{var ne;this.modalState=((ne=this.pendingMatch)==null?void 0:ne.sourceMode)==="bracket"?"bracket":"title",this.renderHud()}),(P=document.getElementById("btn-toggle-rules-fb"))==null||P.addEventListener("click",()=>{this.pendingMatch&&(this.pendingMatch.rules="football",this.renderHud())}),(X=document.getElementById("btn-toggle-rules-brawl"))==null||X.addEventListener("click",()=>{this.pendingMatch&&(this.pendingMatch.rules="brawl",this.renderHud())}),(z=document.getElementById("btn-swap-opponent"))==null||z.addEventListener("click",()=>{const ne=ke.filter(G=>G.id!==this.favoriteTeamId);this.footballOpponentId=ne[Math.floor(Math.random()*ne.length)].id,this.startQuickFootball()}),document.querySelectorAll("[data-watch-bracket]").forEach(ne=>{ne.addEventListener("click",()=>{const G=this.bracket.getMatch(ne.dataset.watchBracket??"");G&&this.openBracketMatchVs(G)})}),document.querySelectorAll("[data-sim-bracket]").forEach(ne=>{ne.addEventListener("click",()=>{this.simBracketMatchReal(ne.dataset.simBracket??"")})}),(Y=document.getElementById("btn-br-next"))==null||Y.addEventListener("click",()=>{const ne=this.bracket.getNextPlayableMatch();ne&&this.openBracketMatchVs(ne)}),(Z=document.getElementById("btn-br-sim-stage"))==null||Z.addEventListener("click",()=>{this.simBracketStageReal()}),(O=document.getElementById("btn-br-rules-fb"))==null||O.addEventListener("click",()=>{this.preferredPlayoffRules="football",this.renderHud()}),(te=document.getElementById("btn-br-rules-brawl"))==null||te.addEventListener("click",()=>{this.preferredPlayoffRules="brawl",this.renderHud()}),(V=document.getElementById("btn-next-round-vs"))==null||V.addEventListener("click",()=>{var G;const ne=this.gauntlet.currentRound;ne&&this.openVsPage({sourceMode:"gauntlet",title:ne.title,subtitle:ne.subtitle,sideAName:ne.sideAName,sideBName:ne.sideBName,sideAColor:ne.sideAColor,sideBColor:ne.sideBColor,sideATeams:ne.sideATeams,sideBTeams:ne.sideBTeams,rules:((G=this.pendingMatch)==null?void 0:G.rules)??"football",canToggleRules:!0,roundNumber:ne.roundNumber})}),document.querySelectorAll("[data-codex-team]").forEach(ne=>{ne.addEventListener("click",()=>{const G=ke.find(ee=>ee.id===ne.dataset.codexTeam);G&&(this.codexTeam=G,this.renderHud())})}),(ge=document.getElementById("btn-set-fav-codex"))==null||ge.addEventListener("click",()=>{this.favoriteTeamId=this.codexTeam.id,this.sim.favoriteTeamId=this.favoriteTeamId,this.renderHud()}),(Ee=document.getElementById("btn-close-inspector"))==null||Ee.addEventListener("click",()=>{this.sim.selectedUid=null,this.renderHud()}),(De=document.getElementById("btn-take-control"))==null||De.addEventListener("click",()=>{this.sim.selectedUid!==null&&(this.sim.controlledUid=this.sim.controlledUid===this.sim.selectedUid?null:this.sim.selectedUid,this.renderHud())}),(ze=document.getElementById("btn-release-control"))==null||ze.addEventListener("click",()=>{this.sim.controlledUid=null,this.renderHud()}),document.querySelectorAll("[data-cast]").forEach(ne=>{ne.addEventListener("click",()=>{if(this.sim.controlledUid===null)return;const G=this.sim.units.find(de=>de.uid===this.sim.controlledUid&&de.alive),ee=parseInt(ne.dataset.cast??"0",10);G&&this.sim.tryCastAbility(G,ee)})})}}new Xf;
