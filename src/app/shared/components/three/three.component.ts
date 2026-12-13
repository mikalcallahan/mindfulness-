import {
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  ViewChild,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-three',
  standalone: true,
  templateUrl: './three.component.html',
  styleUrls: ['./three.component.scss'],
})
export class ThreeComponent {
  readonly paused = signal(false);
  readonly available = signal(false);
  private visible = false;
  private syncPlayback = () => {};

  togglePlayback() {
    this.paused.update(paused => !paused);
    this.syncPlayback();
  }

  private readonly destroyRef = inject(DestroyRef);
  private readonly zone = inject(NgZone);

  @ViewChild('threeContainer', { static: true })
  private threeContainer!: ElementRef<HTMLDivElement>;

  @ViewChild('threeCanvas', { static: true })
  private threeCanvas!: ElementRef<HTMLCanvasElement>;

  constructor() {
    afterNextRender(() => {
      this.zone.runOutsideAngular(() => {
        const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const container = this.threeContainer.nativeElement;
        let started = false;
        let idle: number | undefined;
        const start = () => {
          idle = undefined;
          if (started || !this.visible || this.paused() || this.destroyRef.destroyed) return;
          started = true;
          void this.initThree().catch(() => this.available.set(false));
        };
        const schedule = () => {
          if (started || !this.visible || this.paused() || idle !== undefined) return;
          if ('requestIdleCallback' in window) {
            idle = window.requestIdleCallback(start, { timeout: 1500 });
          } else {
            start();
          }
        };
        const observer = new IntersectionObserver(([entry]) => {
          this.visible = entry.isIntersecting;
          this.syncPlayback();
        });
        const applyPreference = () => {
          this.paused.set(motion.matches);
          if (!started) this.available.set(motion.matches);
          this.syncPlayback();
        };
        this.syncPlayback = schedule;
        applyPreference();
        observer.observe(container);
        motion.addEventListener('change', applyPreference);
        this.destroyRef.onDestroy(() => {
          if (idle !== undefined) window.cancelIdleCallback(idle);
          observer.disconnect();
          motion.removeEventListener('change', applyPreference);
        });
      });
    });
  }

  private async initThree() {
    const THREE = await import('three');
    if (this.destroyRef.destroyed) return;

    const container = this.threeContainer.nativeElement;
    const canvas = this.threeCanvas.nativeElement;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const density = Math.min(window.devicePixelRatio, 1.5);
    renderer.setPixelRatio(density);

    const scene = new THREE.Scene();
    const geometry = new THREE.PlaneGeometry(2, 2, 144, 40);
    const uniforms = {
      time: { value: 0 },
      origin: { value: new THREE.Vector2() },
      age: { value: 3 },
      dark: { value: 0 },
      density: { value: density },
    };
    // Each row is one contour, from the distant ridges to the near shore.
    const material = new THREE.ShaderMaterial({
      uniforms,
      side: THREE.DoubleSide,
      transparent: true,
      forceSinglePass: true,
      vertexShader: `
        uniform float time;
        uniform vec2 origin;
        uniform float age;
        varying vec2 map;
        void main() {
          float x = position.x;
          float z = uv.y;
          map = vec2(x, z);
          float breath = .5 - .5 * cos(time * .785398);
          float ridge = .16 * sin(4.6*x + 5.*z + time*.25)
                      + .08 * sin(8.*x - 5.*z + time*.35);
          float y = -.65 + .96*z + ridge * (.24 + .76*z) * (.8 + .35*breath);
          y += .08 * z * breath;
          float wave = length(vec2(x, y) - origin) - age * .84;
          y += .095 * cos(21.*wave) * exp(-12.*wave*wave) * max(0., 1.-age*.4);
          gl_Position = vec4(x, y, .8*z, 1.);
        }
      `,
      fragmentShader: `
        uniform float dark;
        uniform float density;
        varying vec2 map;
        void main() {
          float row = map.y * 40.;
          float dist = abs(fract(row + .5) - .5);
          float ink = 1. - smoothstep(.05, 1.05, dist / (fwidth(row) * density));
          float edge = 1. - smoothstep(.56, 1., abs(map.x));
          float fade = edge * smoothstep(.0, .26, map.y);
          vec3 paper = mix(vec3(1.), vec3(.047,.047,.055), dark);
          vec3 blue = mix(vec3(.13,.24,.56), vec3(.47,.68,1.), dark);
          vec3 teal = mix(vec3(.04,.53,.58), vec3(.32,.87,.79), dark);
          gl_FragColor = vec4(mix(paper, mix(teal, blue, map.y), ink), fade);
        }
      `,
    });
    scene.add(new THREE.Mesh(geometry, material));
    const camera = new THREE.Camera();
    const theme = window.matchMedia('(prefers-color-scheme: dark)');
    let previousTime = 0;
    let frame = 0;

    // Coalesce interactions and idle motion into one draw per display frame.
    const requestDraw = () => {
      if (!frame && this.visible && !document.hidden && !canvas.hidden) {
        frame = requestAnimationFrame(render);
      }
    };
    const render = (time: number) => {
      frame = 0;
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      uniforms.time.value += delta;
      uniforms.age.value += delta;
      previousTime = time;
      if (!this.paused()) requestDraw();
      uniforms.dark.value = Number(theme.matches);
      renderer.render(scene, camera);
    };
    const resize = () => {
      const { width, height } = container.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      requestDraw();
    };
    const updateAnimation = () => {
      previousTime = 0;
      cancelAnimationFrame(frame);
      frame = 0;
      requestDraw();
    };
    const ripple = (x: number, y: number) => {
      if (this.paused()) return;
      uniforms.origin.value.set(x, y);
      uniforms.age.value = 0;
      requestDraw();
    };
    const controls = new AbortController();
    const options = { signal: controls.signal };
    canvas.addEventListener('click', event => {
      const rect = canvas.getBoundingClientRect();
      ripple(2 * (event.clientX - rect.left) / rect.width - 1,
        1 - 2 * (event.clientY - rect.top) / rect.height);
    }, options);
    canvas.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (!event.repeat) ripple(0, 0);
    }, options);
    const showFallback = () => {
      canvas.hidden = true;
      this.available.set(false);
      updateAnimation();
    };
    const showScene = () => {
      resize();
      canvas.hidden = false;
      this.available.set(true);
      updateAnimation();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    this.syncPlayback = updateAnimation;
    theme.addEventListener('change', requestDraw, options);
    document.addEventListener('visibilitychange', updateAnimation);
    canvas.addEventListener('webglcontextlost', showFallback);
    canvas.addEventListener('webglcontextrestored', showScene);

    this.destroyRef.onDestroy(() => {
      controls.abort();
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', updateAnimation);
      canvas.removeEventListener('webglcontextlost', showFallback);
      canvas.removeEventListener('webglcontextrestored', showScene);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    });
    showScene();
  }
}
