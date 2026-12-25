import { useEffect, useRef, useState } from "react";

/* AUREL DENTAL — Section 12 · Premium 3D Visual Identity.
   A sculpted anatomical tooth, raymarched in a single WebGL fragment
   shader (signed-distance field, smooth-union crown + twin roots).
   No three.js, no model file, no cartoon: porcelain ivory, translucent
   glass edges, champagne-gold neck band, pearl fresnel, cinematic
   three-point lighting. Mouse tilts, scroll turns, it floats and
   slowly rotates; pauses offscreen; reduced-motion renders one frame. */

const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uRot; uniform float uScroll;
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float sdEll(vec3 p,vec3 r){float k0=length(p/r);float k1=length(p/(r*r));return k0*(k0-1.)/k1;}
float sdCapsule(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}
float sdCone(vec3 p,vec3 a,vec3 b,float r1,float r2){
  vec3 ba=b-a;float l2=dot(ba,ba);float rr=r1-r2;float a2=l2-rr*rr;float il2=1./l2;
  vec3 pa=p-a;float y=dot(pa,ba);float z=y-l2;vec3 x=pa*l2-ba*y;float x2=dot(x,x);float y2=y*y*l2;float z2=z*z*l2;
  float k=sign(rr)*rr*rr*x2;
  if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il2-r2;
  if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il2-r1;
  return (sqrt(x2*a2*il2)+y*rr)*il2-r1;}
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}

float tooth(vec3 p){
  /* gentle anatomical bend */
  p.x += 0.035*sin(p.y*1.5);
  /* neck pinch — crown shoulders, waist, then root trunk */
  p.x *= 1.0 + 0.12*exp(-pow((p.y+0.10)*3.0,2.));
  p.z *= 1.0 + 0.14*exp(-pow((p.y+0.10)*3.0,2.));
  /* crown — broad molar mass, wider than tall, sculpted not spherical */
  float crown = sdEll(p-vec3(0.,0.36,0.), vec3(0.68,0.46,0.54));
  crown = smin(crown, sdEll(p-vec3(0.,0.10,0.), vec3(0.56,0.42,0.46)), 0.18);
  /* flattened occlusal table with four soft cusps */
  float cusp = exp(-(pow(abs(p.x)-0.32,2.)+pow(abs(p.z)-0.20,2.))*16.0);
  crown = max(crown, p.y - (0.72 + 0.10*cusp));
  /* central occlusal groove */
  crown = max(crown, -(length((p-vec3(0.,0.94,0.))*vec3(0.75,1.,1.25))-0.24));
  /* neck / root trunk */
  float body = sdCapsule(p*vec3(1.,1.,1.10), vec3(0.,0.30,0.), vec3(0.,-0.20,0.), 0.345);
  /* twin roots — thick, blunt, gently splayed (never fangs) */
  vec3 pl = p; pl.x += 0.07*smoothstep(0.,-0.9,p.y);
  vec3 pr = p; pr.x -= 0.07*smoothstep(0.,-0.9,p.y);
  float rootL = sdCone(pl, vec3(-0.23,-0.06,0.02), vec3(-0.35,-0.85,0.03), 0.250, 0.092);
  float rootR = sdCone(pr, vec3( 0.23,-0.06,-0.02), vec3( 0.36,-0.82,-0.03), 0.245, 0.090);
  float d = smin(crown, body, 0.17);
  d = smin(d, rootL, 0.14);
  d = smin(d, rootR, 0.14);
  /* fine enamel undulation — sculpted, never noisy */
  d += 0.003*sin(p.y*20.0 + sin(atan(p.z,p.x)*6.0)*1.3) * smoothstep(-0.1,0.7,p.y);
  return d;
}
vec3 calcNormal(vec3 p){
  vec2 e=vec2(1.,-1.)*0.0016;
  return normalize(e.xyy*tooth(p+e.xyy)+e.yyx*tooth(p+e.yyx)+e.yxy*tooth(p+e.yxy)+e.xxx*tooth(p+e.xxx));
}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){
  vec2 uv=(2.*gl_FragCoord.xy-uRes)/uRes.y;
  /* cinematic backdrop — deep green vignette, champagne glow, gold dust */
  vec3 bg=mix(vec3(0.070,0.085,0.078),vec3(0.145,0.205,0.180),smoothstep(1.35,-0.3,length(uv-vec2(0.2,0.3))));
  bg+=vec3(0.85,0.72,0.50)*0.24*exp(-length(uv-vec2(0.0,0.12))*1.7);
  bg+=vec3(0.85,0.72,0.50)*0.08*exp(-abs(length(uv-vec2(0.0,0.08))-0.82)*3.2);
  bg+=vec3(0.85,0.72,0.50)*0.16*exp(-length(uv-vec2(0.65,0.68))*2.0);
  bg+=vec3(0.65,0.55,0.38)*0.10*exp(-length(uv-vec2(-0.85,-0.55))*1.8);
  vec2 guv=uv*22.0+vec2(uTime*0.35,uTime*0.8);
  vec2 gp=floor(guv); vec2 gf=fract(guv)-0.5;
  float dust=step(0.982,hash(gp))*smoothstep(0.20,0.0,length(gf))*0.8;
  bg+=vec3(0.85,0.72,0.50)*dust*(0.4+0.6*sin(uTime*2.0+hash(gp+7.)*40.));
  /* soft contact shadow */
  float sh=exp(-pow((uv.x)/0.68,2.)-pow((uv.y+0.94)/0.11,2.));
  bg*=1.0-0.50*sh;

  vec3 ro=vec3(0.,0.02,2.78);
  float fit=clamp((uRes.x/uRes.y)/1.30,0.58,1.0);
  vec3 rd=normalize(vec3(uv/fit,-1.85));
  float angY=uRot.x+uScroll*1.5+sin(uTime*0.22)*0.38;
  float angX=uRot.y-0.03+sin(uTime*0.17)*0.04;
  mat3 R=rotY(angY)*rotX(angX);
  float bob=sin(uTime*0.8)*0.045;
  float t=0.6; float hit=-1.; vec3 lp=vec3(0.);
  for(int i=0;i<88;i++){
    vec3 p=ro+rd*t;
    lp=R*(p-vec3(0.,bob,0.));
    float d=tooth(lp);
    if(d<0.0012){hit=t;break;}
    t+=d*0.82;
    if(t>6.0)break;
  }
  vec3 col=bg;
  if(hit>0.){
    vec3 p=ro+rd*hit;
    vec3 nLocal=calcNormal(lp);
    vec3 n=nLocal*R; /* back to world: vector*matrix applies the inverse rotation */
    n=normalize(n);
    vec3 v=normalize(ro-p);
    float fres=pow(1.-max(dot(n,v),0.),3.);
    /* materials by anatomy: porcelain crown, glassier roots, gold neck band */
    float goldBand=smoothstep(0.055,0.022,abs(lp.y+0.17))*smoothstep(0.20,0.32,length(lp.xz));
    float rootGlass=smoothstep(-0.12,-0.80,lp.y);
    vec3 porcelain=mix(vec3(0.945,0.912,0.855),vec3(0.855,0.778,0.652),smoothstep(0.85,-0.5,lp.y));
    porcelain=mix(porcelain,vec3(0.835,0.745,0.600),rootGlass*0.55);
    vec3 gold=vec3(0.800,0.638,0.418);
    vec3 albedo=mix(porcelain,gold,goldBand*0.85);
    /* cinematic three-point lighting */
    vec3 key=normalize(vec3(0.75,0.9,0.65));
    vec3 rim=normalize(vec3(-0.85,0.25,-0.4));
    vec3 fill=normalize(vec3(-0.5,-0.2,0.8));
    float wrap=pow(clamp((dot(n,key)+0.55)/1.55,0.,1.),1.6); /* subsurface wrap */
    float diff=max(dot(n,key),0.);
    float rimL=pow(max(dot(n,rim),0.),2.)*fres;
    float fillL=max(dot(n,fill),0.)*0.28;
    vec3 h=normalize(key+v);
    float spec=pow(max(dot(n,h),0.),170.)*(0.34+goldBand*1.9);
    float spec2=pow(max(dot(n,normalize(rim+v)),0.),36.)*0.35;
    /* pearl iridescence on the fresnel edge */
    vec3 pearl=0.5+0.5*cos(6.2831*(fres*0.9+vec3(0.0,0.12,0.28)));
    vec3 env=mix(vec3(0.10,0.14,0.12),vec3(0.85,0.76,0.58),smoothstep(-0.6,0.9,reflect(-v,n).y));
    col=albedo*(0.15+wrap*0.74+fillL);
    col+=vec3(1.0,0.92,0.78)*diff*0.20;
    col+=gold*rimL*1.45;
    col+=pearl*fres*(0.20+rootGlass*0.42);          /* translucent glass roots */
    col+=vec3(0.85,0.74,0.55)*rootGlass*fres*0.35;  /* light through root glass */
    col+=env*fres*(0.34+goldBand*1.05);             /* champagne reflection */
    col+=vec3(1.0,0.96,0.88)*spec;
    col+=gold*spec2;
    /* gentle depth fog into backdrop */
    col=mix(col,bg,smoothstep(3.2,4.4,hit)*0.35);
  }
  /* vignette + grade */
  col*=1.0-0.28*pow(length(uv)*0.72,2.);
  col=pow(col,vec3(0.96));
  gl_FragColor=vec4(col,1.0);
}`;

const VERT = `attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

export default function AurelTooth3D() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: true, alpha: false }) as WebGLRenderingContext | null;
    if (!gl) { setFailed(true); return; }

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || "shader");
      return sh;
    };
    let prog: WebGLProgram;
    try {
      prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error("link");
    } catch { setFailed(true); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    const uRot = gl.getUniformLocation(prog, "uRot");
    const uScroll = gl.getUniformLocation(prog, "uScroll");

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let raf = 0, visible = true, start = performance.now();
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    let scrollP = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.25 : 1.75);
      canvas.width = Math.max(2, Math.round(r.width * dpr));
      canvas.height = Math.max(2, Math.round(r.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(canvas);

    const draw = (now: number) => {
      cur.x += (target.x - cur.x) * 0.06;
      cur.y += (target.y - cur.y) * 0.06;
      const r = canvas.getBoundingClientRect();
      scrollP = Math.max(-1, Math.min(1, (window.innerHeight / 2 - (r.top + r.height / 2)) / window.innerHeight));
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, reduced ? 2.4 : (now - start) / 1000);
      gl.uniform2f(uRot, cur.x, cur.y);
      gl.uniform1f(uScroll, scrollP);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduced) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
    }, { threshold: 0.05 });
    io.observe(canvas);

    const onMove = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      target.x = ((ev.clientX - r.left) / r.width - 0.5) * 1.15;
      target.y = ((ev.clientY - r.top) / r.height - 0.5) * 0.55;
    };
    const onLeave = () => { target.x = 0; target.y = 0; };
    if (!coarse && !reduced) {
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerleave", onLeave);
    }
    const onVis = () => { if (!document.hidden && visible && !reduced) { start = performance.now() - 2400; raf = requestAnimationFrame(draw); } };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      /* no loseContext: StrictMode remount must reuse a live context */
    };
  }, []);

  if (failed) {
    return (
      <div className="au-tooth-fallback" role="img"
        aria-label="AUREL sculpted tooth — porcelain, glass and champagne gold (static fallback)">
        <span>AUREL</span><small>Porcelain · Glass · Champagne Gold</small>
      </div>
    );
  }
  return (
    <canvas ref={ref} className="au-tooth-canvas" role="img"
      aria-label="Photorealistic sculpted anatomical tooth in porcelain ivory, translucent glass and champagne gold, slowly rotating under cinematic light" />
  );
}
