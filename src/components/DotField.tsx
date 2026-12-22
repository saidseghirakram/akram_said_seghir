import { useEffect, useRef } from "react";
import type { Formation } from "@/lib/dots";
import { clamp, reducedMotion } from "@/lib/motion";

const VERT = `
attribute vec3 a; attribute vec3 b; attribute float s;
uniform float t, time, dpr, reach; uniform vec2 res; uniform vec3 mouse;
varying float vr;
void main(){
  float k = clamp((t - s*.5)/.5, 0., 1.); k = k*k*(3.-2.*k);
  vec2 p = mix(a.xy, b.xy, k);
  float r = mix(a.z, b.z, k);
  vec2 d = b.xy - a.xy;
  p += vec2(-d.y, d.x) * sin(k*3.14159) * (s-.5) * .55;
  p += vec2(sin(time*.9 + s*40.), cos(time*.7 + s*61.)) * .55;
  vec2 q = p - mouse.xy; float l = length(q) + .001;
  float f = 1. - smoothstep(0., reach, l); f = f*f*mouse.z;
  p += q/l * f * reach * .75;
  r *= 1. + f*1.1;
  vr = r*dpr;
  gl_PointSize = r < .05 ? 0. : (r*2.+1.5)*dpr;
  vec2 c = p/res*2.-1.;
  gl_Position = vec4(r < .05 ? vec2(9.) : vec2(c.x, -c.y), 0., 1.);
}`;
const FRAG = `
precision mediump float; varying float vr; uniform vec3 ink;
void main(){
  float d = length(gl_PointCoord-.5) * (vr*2.+1.5);
  float o = clamp(vr - d + .5, 0., 1.);
  gl_FragColor = vec4(ink*o, o);
}`;

type Props = {
  count: number;
  /** Dot layouts for a given canvas size. Progress 0…n-1 morphs through them. */
  build: (w: number, h: number) => Promise<Formation[]> | Formation[];
  progress: { current: number };
  reach?: number;
  className?: string;
  onReady?: () => void;
};

/** Thousands of ink dots that morph between layouts and part around the pointer. */
export function DotField({ count, build, progress, reach = 95, className, onReady }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const cb = useRef({ build, onReady });
  cb.current = { build, onReady };

  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      premultipliedAlpha: true,
    });
    if (!gl) return;

    const prog = gl.createProgram()!;
    for (const [type, src] of [
      [gl.VERTEX_SHADER, VERT],
      [gl.FRAGMENT_SHADER, FRAG],
    ] as const) {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    gl.useProgram(prog);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    const U = {
      t: u("t"),
      time: u("time"),
      dpr: u("dpr"),
      reach: u("reach"),
      res: u("res"),
      mouse: u("mouse"),
      ink: u("ink"),
    };
    const [A, B, S] = ["a", "b", "s"].map((n) => gl.getAttribLocation(prog, n));
    const seeds = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, seeds);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      Float32Array.from({ length: count }, () => Math.random()),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(S);
    gl.vertexAttribPointer(S, 1, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(A);
    gl.enableVertexAttribArray(B);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    let buffers: WebGLBuffer[] = [];
    let raf = 0;
    let visible = false;
    let dead = false;
    let job = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const still = reducedMotion();
    const m = { x: -999, y: -999, z: 0, tx: -999, ty: -999, tz: 0 };

    const readInk = () => {
      const v = getComputedStyle(canvas)
        .color.match(/[\d.]+/g)
        ?.map(Number) ?? [0, 0, 0];
      gl.uniform3f(U.ink, v[0] / 255, v[1] / 255, v[2] / 255);
    };

    const frame = (now: number) => {
      raf = 0;
      if (dead || !visible) return;
      raf = requestAnimationFrame(frame);
      if (!buffers.length) return;
      m.x += (m.tx - m.x) * 0.18;
      m.y += (m.ty - m.y) * 0.18;
      m.z += (m.tz - m.z) * 0.1;
      const last = buffers.length - 1;
      const p = clamp(progress.current, 0, last);
      const i = Math.min(Math.floor(p), Math.max(0, last - 1));
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[i]);
      gl.vertexAttribPointer(A, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers[Math.min(i + 1, last)]);
      gl.vertexAttribPointer(B, 3, gl.FLOAT, false, 0, 0);
      gl.uniform1f(U.t, p - i);
      gl.uniform1f(U.time, still ? 0 : now / 1000);
      gl.uniform3f(U.mouse, m.x, m.y, m.z);
      gl.drawArrays(gl.POINTS, 0, count);
    };
    const wake = () => {
      if (!raf && visible) raf = requestAnimationFrame(frame);
    };

    const layout = async () => {
      const nw = canvas.clientWidth;
      const nh = canvas.clientHeight;
      if (!nw || !nh || (nw === w && nh === h)) return;
      w = nw;
      h = nh;
      const id = ++job;
      const forms = await cb.current.build(w, h);
      if (dead || id !== job) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(U.res, w, h);
      gl.uniform1f(U.dpr, dpr);
      gl.uniform1f(U.reach, reach);
      readInk();
      const first = !buffers.length;
      buffers.forEach((b) => gl.deleteBuffer(b));
      buffers = forms.map((f) => {
        const b = gl.createBuffer()!;
        gl.bindBuffer(gl.ARRAY_BUFFER, b);
        gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
        return b;
      });
      if (first) cb.current.onReady?.();
      wake();
    };

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      m.tx = e.clientX - r.left;
      m.ty = e.clientY - r.top;
      if (m.tz === 0) {
        m.x = m.tx;
        m.y = m.ty;
      }
      m.tz = m.tx > -80 && m.ty > -80 && m.tx < w + 80 && m.ty < h + 80 ? 1 : 0;
    };
    const leave = () => {
      m.tz = 0;
    };

    const ro = new ResizeObserver(() => void layout());
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("flip", readInk);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("flip", readInk);
      buffers.forEach((b) => gl.deleteBuffer(b));
      gl.deleteBuffer(seeds);
      gl.deleteProgram(prog);
    };
  }, [count, progress, reach]);

  return <canvas ref={ref} aria-hidden className={`text-ink ${className ?? ""}`} />;
}
