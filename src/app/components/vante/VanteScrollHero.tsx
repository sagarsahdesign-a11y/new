import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import { LiquidThemeToggle } from './LiquidThemeToggle';
import { EyeFollowButton } from './EyeFollowButton';
import { HamburgerMenuIcon } from './HamburgerMenuIcon';
import { StarfieldBackground } from './StarfieldBackground';

const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export interface VanteCardItem {
  title: string;
  src: string;
  kind?: 'video' | 'image';
  to?: string;
  href?: string;
}

interface VanteScrollHeroProps {
  items: VanteCardItem[];
  line1: string;
  line2: string;
  caption: string;
  bottomLeft: string;
  bottomMid: [string, string, string, string];
  bottomRight: string;
  bottomHref?: string;
  hintText?: string;
  switchLabel: string;
  switchTo: string;
  menuOpen?: boolean;
  onMenuClick?: () => void;
}

export function VanteScrollHero({
  items,
  line1,
  line2,
  caption,
  bottomLeft,
  bottomMid,
  bottomRight,
  bottomHref = '#projects',
  hintText = 'SCROLL TO EXPLORE',
  switchLabel,
  switchTo,
  menuOpen = false,
  onMenuClick,
}: VanteScrollHeroProps) {
  const navigate = useNavigate();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const l1Ref = useRef<HTMLDivElement | null>(null);
  const l2Ref = useRef<HTMLDivElement | null>(null);
  const capRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const crossRef = useRef<HTMLDivElement | null>(null);
  const pagerRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const nameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let disposed = false;
    let rafId = 0;
    let cleanupListeners: (() => void) | null = null;

    (async () => {
      const THREE = await import(/* @vite-ignore */ THREE_CDN);
      if (disposed || !canvasRef.current || !trackRef.current || !stageRef.current) return;

      const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
      const mix = (a: number, b: number, t: number) => a + (b - a) * t;
      const ease = (t: number) => t * t * (3 - 2 * t);
      const out = (t: number) => 1 - (1 - t) ** 3;
      const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

      const canvas = canvasRef.current;
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      renderer.setClearColor(0, 0);
      renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
      const scene = new THREE.Scene();
      const FOV = 35;
      const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

      let path: InstanceType<typeof THREE.CatmullRomCurve3>;
      let PATH_L = 1;
      const SAMPLES = 1200;
      const pathP: InstanceType<typeof THREE.Vector3>[] = [];
      const pathT: InstanceType<typeof THREE.Vector3>[] = [];
      const PH0 = -1.5;
      const PH1 = Math.PI * 2 + 1.35;

      function buildPath() {
        const pts = [];
        for (let i = 0; i <= 160; i++) {
          const t = i / 160;
          const ph = mix(PH0, PH1, t);
          const cs = Math.cos(ph);
          const u = 2 * t - 1;
          const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
          const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
          pts.push(
            new THREE.Vector3(
              edge * Math.sin(ph) * depth * 0.561,
              0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63,
              -depth,
            ),
          );
        }
        path = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
        path.arcLengthDivisions = 1500;
        PATH_L = path.getLength();
        pathP.length = pathT.length = 0;
        for (let i = 0; i <= SAMPLES; i++) {
          const u = i / SAMPLES;
          pathP.push(path.getPointAt(u));
          pathT.push(path.getTangentAt(u));
        }
      }

      const at = (
        s: number,
        op: InstanceType<typeof THREE.Vector3>,
        ot: InstanceType<typeof THREE.Vector3>,
      ) => {
        const f = clamp(s / PATH_L) * SAMPLES;
        const i = Math.min(SAMPLES - 1, Math.floor(f));
        const k = f - i;
        op.lerpVectors(pathP[i], pathP[i + 1], k);
        ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
      };

      const CARD_W = 2.1;
      const CARD_H = 1.32;
      const GAP = 0.03;
      const STEP = CARD_W + GAP;
      const NX = 28;
      const NY = 3;

      const vs = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
      const fs = `uniform sampler2D map;uniform vec2 cover;uniform float aspect,ready,radius;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
  vec3 c=mix(vec3(.075),texture2D(map,(uv-.5)*cover+.5).rgb,ready);
  float edge=smoothstep(-.012-px,-.012,d);
  gl_FragColor=vec4(mix(c,vec3(1.),edge*.1),a);
}`;

      const texLoader = new THREE.TextureLoader();
      texLoader.setCrossOrigin('anonymous');

      const cards = items.map((item, i) => {
        const isVideo = item.kind === 'video' || item.src.endsWith('.mp4');
        let v: HTMLVideoElement | null = null;
        let tex: InstanceType<typeof THREE.Texture>;

        const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
        const mat = new THREE.ShaderMaterial({
          vertexShader: vs,
          fragmentShader: fs,
          transparent: true,
          side: THREE.DoubleSide,
          uniforms: {
            map: { value: null },
            cover: { value: new THREE.Vector2(1, 1) },
            aspect: { value: CARD_W / CARD_H },
            ready: { value: 0 },
            radius: { value: 0.018 },
          },
        });

        if (isVideo) {
          v = document.createElement('video');
          Object.assign(v, {
            crossOrigin: 'anonymous',
            muted: true,
            loop: true,
            playsInline: true,
            preload: 'auto',
            src: item.src,
          });
          v.setAttribute('playsinline', '');
          tex = new THREE.VideoTexture(v);
          tex.colorSpace = THREE.NoColorSpace;
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          mat.uniforms.map.value = tex;
          v.addEventListener('loadeddata', () => {
            if (!v) return;
            const va = v.videoWidth / Math.max(1, v.videoHeight);
            const ca = CARD_W / CARD_H;
            mat.uniforms.cover.value.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca);
            mat.uniforms.ready.value = 1;
          });
        } else {
          tex = texLoader.load(item.src, (loaded) => {
            const img = loaded.image as HTMLImageElement;
            const va = (img?.naturalWidth || 16) / Math.max(1, img?.naturalHeight || 10);
            const ca = CARD_W / CARD_H;
            mat.uniforms.cover.value.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca);
            mat.uniforms.ready.value = 1;
          });
          tex.colorSpace = THREE.NoColorSpace;
          tex.minFilter = THREE.LinearFilter;
          tex.magFilter = THREE.LinearFilter;
          tex.generateMipmaps = false;
          mat.uniforms.map.value = tex;
        }

        const mesh = new THREE.Mesh(geo, mat);
        mesh.frustumCulled = false;
        scene.add(mesh);

        return {
          i,
          item,
          v,
          tex,
          geo,
          mat,
          mesh,
          rect: null as ReturnType<typeof grid> | null,
        };
      });

      const GZ = 8;
      let W = 1;
      let H = 1;
      let asp = 1;
      let cols = 3;
      let rows = 2;
      let tanH = 0.3153;

      function resize() {
        W = window.innerWidth;
        H = window.innerHeight;
        asp = W / H;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, W < 768 ? 1.5 : 2));
        renderer.setSize(W, H, false);
        camera.aspect = asp;
        camera.fov = asp < 16 / 9 ? (Math.atan(0.561 / asp) * 360) / Math.PI : FOV;
        camera.updateProjectionMatrix();
        tanH = Math.tan((camera.fov * Math.PI) / 360);
        cols = asp < 0.9 ? 2 : 3;
        rows = asp < 0.9 ? 3 : 2;
      }

      resize();
      buildPath();

      function grid(i: number) {
        const vh = 2 * GZ * tanH;
        const vw = vh * asp;
        const gw = vw * (cols === 3 ? 0.74 : 0.88);
        const gap = gw * 0.017;
        const cw = (gw - gap * (cols - 1)) / cols;
        const ch = cw / (CARD_W / CARD_H);
        const gh = ch * rows + gap * 1.6 * (rows - 1);
        const c = i % cols;
        const r = Math.floor(i / cols);
        return {
          x: -gw / 2 + cw / 2 + c * (cw + gap),
          y: gh / 2 - ch / 2 - r * (ch + gap * 1.6),
          w: cw,
          h: ch,
          vw,
          vh,
          c,
          r,
        };
      }

      let target = 0;
      let p = 0;
      const readScroll = () => {
        const t = trackRef.current;
        if (!t) return;
        target = clamp(window.scrollY / Math.max(1, t.offsetHeight - window.innerHeight));
      };
      readScroll();

      const op = new THREE.Vector3();
      const ot = new THREE.Vector3();
      const up = new THREE.Vector3();
      const Y = new THREE.Vector3(0, 1, 0);
      const vp = new THREE.Vector3();

      function poseRibbon(c: (typeof cards)[number], head: number) {
        const pos = c.geo.attributes.position;
        const centre = head - c.i * STEP;
        for (let iy = 0; iy <= NY; iy++) {
          for (let ix = 0; ix <= NX; ix++) {
            const k = iy * (NX + 1) + ix;
            const lu = ix / NX - 0.5;
            const lv = 0.5 - iy / NY;
            at(centre + lu * CARD_W, op, ot);
            up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
            vp.copy(op).addScaledVector(up, lv * CARD_H);
            pos.setXYZ(k, vp.x, vp.y, vp.z);
          }
        }
        pos.needsUpdate = true;
      }

      function poseGrid(c: (typeof cards)[number], q: number) {
        const g = grid(c.i);
        const pos = c.geo.attributes.position;
        const dx = (g.c - (cols - 1) / 2) * 1.2;
        const dy = g.r < rows / 2 ? 1 : -1;
        const ox = dx * g.vw * 0.62 * (1 - q);
        const oy = dy * g.vh * (g.c === 1 ? 0.95 : 0.34) * (1 - q);
        const tilt = (1 - q) * 0.22 * (g.c - 1 || 0.5) * dy;
        const cs = Math.cos(tilt);
        const sn = Math.sin(tilt);
        for (let iy = 0; iy <= NY; iy++) {
          for (let ix = 0; ix <= NX; ix++) {
            const k = iy * (NX + 1) + ix;
            const x = (ix / NX - 0.5) * g.w;
            const y = (0.5 - iy / NY) * g.h;
            pos.setXYZ(
              k,
              g.x + ox + x * cs - y * sn,
              g.y + oy + x * sn + y * cs,
              -GZ - (1 - q) * 0.6 * Math.sin((ix / NX) * Math.PI),
            );
          }
        }
        pos.needsUpdate = true;
        c.rect = g;
      }

      const RIB_A = 0.02;
      const RIB_B = 0.68;

      function renderScene() {
        const pp = p;
        const startRun = asp < 0.9 ? -4 : -24;
        const run = mix(startRun, 76, span(pp, 0, 0.58));
        if (l1Ref.current) l1Ref.current.style.transform = `translate3d(${run}vw,0,0)`;
        if (l2Ref.current) l2Ref.current.style.transform = `translate3d(${-run}vw,0,0)`;

        const capA = 1 - span(pp, 0.52, 0.57);
        if (capRef.current) {
          capRef.current.style.opacity = String(capA);
          capRef.current.style.transform = 'translate(-50%,-50%)';
        }

        const intro = 1 - span(pp, 0, 0.05);
        for (const el of [hintRef.current, pagerRef.current, crossRef.current, glowRef.current]) {
          if (el) el.style.opacity = String(intro);
        }

        if (ruleRef.current) {
          ruleRef.current.style.transform = `scaleX(${ease(span(pp, 0.76, 0.90))})`;
          ruleRef.current.style.top = '50%';
        }

        const pr = span(pp, RIB_A, RIB_B);
        const head = mix(0, PATH_L + cards.length * STEP, pr);
        for (const c of cards) {
          const s = head - c.i * STEP;
          const end = PATH_L - CARD_W;
          if (s < end) {
            c.mesh.visible = s > CARD_W;
            c.rect = null;
            if (c.mesh.visible) poseRibbon(c, head);
          } else if (c.i < cols * rows) {
            const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (PATH_L + cards.length * STEP));
            const q = out(span(pp, st, st + 0.13));
            c.mesh.visible = q > 0.001;
            if (c.mesh.visible) poseGrid(c, q);
          } else {
            c.mesh.visible = false;
            c.rect = null;
          }
        }
        renderer.render(scene, camera);
      }

      const findHit = (clientX: number, clientY: number) => {
        if (p <= 0.86) return null;
        const nx = clientX / W - 0.5;
        const ny = 0.5 - clientY / H;
        for (const c of cards) {
          const g = c.rect;
          if (!g) continue;
          const x = nx * g.vw;
          const y = ny * g.vh;
          if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) return c;
        }
        return null;
      };

      const onPointerMove = (e: PointerEvent) => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        const nameEl = nameRef.current;
        const stage = stageRef.current;
        if (!nameEl || !stage) return;
        const hit = findHit(e.clientX, e.clientY);
        stage.style.cursor = hit ? 'pointer' : 'default';
        nameEl.style.opacity = hit ? '1' : '0';
        if (hit) {
          nameEl.textContent = hit.item.title;
          nameEl.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`;
        }
      };

      const onStageClick = (e: MouseEvent) => {
        if ((e.target as HTMLElement | null)?.closest('.top, .bot')) return;
        const hit = findHit(e.clientX, e.clientY);
        if (!hit) return;
        if (hit.item.to) {
          navigate(hit.item.to);
        } else if (hit.item.href) {
          window.open(hit.item.href, '_blank', 'noopener,noreferrer');
        }
      };

      const stage = stageRef.current;
      window.addEventListener('resize', resize);
      window.addEventListener('scroll', readScroll, { passive: true });
      stage.addEventListener('pointermove', onPointerMove);
      stage.addEventListener('click', onStageClick);

      cleanupListeners = () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('scroll', readScroll);
        stage.removeEventListener('pointermove', onPointerMove);
        stage.removeEventListener('click', onStageClick);
        cards.forEach((c) => {
          if (c.v) {
            c.v.pause();
            c.v.src = '';
          }
          c.tex.dispose();
          c.geo.dispose();
          c.mat.dispose();
        });
        renderer.dispose();
      };

      let isHeroInView = true;
      const heroIo =
        typeof IntersectionObserver !== 'undefined' && trackRef.current
          ? new IntersectionObserver(
              (entries) => {
                isHeroInView = entries[0]?.isIntersecting ?? true;
              },
              { threshold: 0.01 }
            )
          : null;
      if (heroIo && trackRef.current) heroIo.observe(trackRef.current);

      const loop = () => {
        if (disposed) return;
        if (isHeroInView) {
          p += (target - p) * 0.09;
          if (Math.abs(target - p) < 0.00005) p = target;
          for (const c of cards) {
            if (c.v) {
              if (c.mesh.visible && c.v.paused) c.v.play().catch(() => { });
              else if (!c.mesh.visible && !c.v.paused) c.v.pause();
            }
          }
          renderScene();
        } else {
          for (const c of cards) {
            if (c.v && !c.v.paused) c.v.pause();
          }
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);

      const prevCleanup = cleanupListeners;
      cleanupListeners = () => {
        heroIo?.disconnect();
        prevCleanup?.();
      };
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      cleanupListeners?.();
    };
  }, [items, navigate]);

  return (
    <div id="track" ref={trackRef}>
      <main className="stage" id="stage" ref={stageRef}>
        <StarfieldBackground />
        <h1 aria-label={`${line1} ${line2}`}>
          <div className="hl" id="l1" ref={l1Ref} aria-hidden="true">
            <span>{line1}</span>
          </div>
          <div className="hl" id="l2" ref={l2Ref} aria-hidden="true">
            <span>{line2}</span>
          </div>
        </h1>
        <div id="cap" ref={capRef}>
          {caption}
        </div>
        <div id="glow" ref={glowRef} />
        <div id="cross" ref={crossRef}>
          <i>+</i>
        </div>
        <div id="rule" ref={ruleRef} />
        <canvas id="gl" ref={canvasRef} />
        <div id="hint" ref={hintRef}>
          {hintText} &nbsp;→
        </div>

        <header className="top">
          <div className="logo">
            <svg viewBox="0 0 22 18">
              <path d="M11 0l11 18h-6.200L11 9.600 6.200 18H0z" />
            </svg>
            SAGAR
          </div>
          <div id="pager" ref={pagerRef}>
            <span>←</span>
            <span>→</span>
          </div>
          <nav className="acts">
            <LiquidThemeToggle />
            <Link to={switchTo}>{switchLabel}</Link>
            <EyeFollowButton
              href="mailto:sagar.sah.design@gmail.com"
              text="LET'S TALK"
            />
            <button type="button" className="vante-pill" onClick={onMenuClick}>
              MENU
              <HamburgerMenuIcon isOpen={menuOpen} size={16} strokeWidth={2.5} />
            </button>
          </nav>
        </header>

        <footer className="bot">
          <p>{bottomLeft}</p>
          <div className="mid">
            {bottomMid[0]}
            <s>/</s>
            {bottomMid[1]}
            <s>/</s>
            {bottomMid[2]}
            <s>/</s>
            {bottomMid[3]}
          </div>
          <a
            href={bottomHref}
            onClick={(e) => {
              if (bottomHref.startsWith('#')) {
                e.preventDefault();
                document
                  .getElementById(bottomHref.slice(1))
                  ?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="r no-underline text-inherit cursor-pointer"
          >
            {bottomRight}
          </a>
        </footer>
        <div id="name" ref={nameRef} />
      </main>
    </div>
  );
}
