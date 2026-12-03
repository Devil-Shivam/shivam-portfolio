import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import ShapeGrid from './ShapeGrid.jsx';

const BOX_WIDTH = 12.2;
const FACE_HEIGHT = 1.92;
const HALF_SIDE = FACE_HEIGHT * 0.5;
const TEX_W = 4096;
const TEX_H = 640;
const FOV = 44;

export default function PortfolioHero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    // Hardware-aware quality tier: keep the full desktop scene, reduce only
    // render/texture workload on constrained devices.
    const memory = navigator.deviceMemory || 4;
    const cores = navigator.hardwareConcurrency || 4;
    const constrained = Boolean(navigator.connection?.saveData) || memory <= 2 || cores <= 4;
    const mediumPower = !constrained && (memory <= 4 || cores <= 6);
    const textureWidth = constrained ? 2048 : mediumPower ? 3072 : TEX_W;
    const textureHeight = constrained ? 320 : mediumPower ? 480 : TEX_H;
    const antialias = !constrained;
    const context = canvas.getContext('webgl2', {
      alpha: true,
      antialias,
      powerPreference: constrained ? 'default' : 'high-performance'
    });
    if (!context) {
      console.warn('PortfolioHero could not initialize because WebGL2 is unavailable.');
      return undefined;
    }

    let disposed = false;
    let raf = 0;
    let initialized = false;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      context,
      antialias,
      alpha: true,
      powerPreference: constrained ? 'default' : 'high-performance'
    });
    const maxDpr = constrained ? 0.85 : mediumPower ? 1 : 1.35;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    const targetFrameMs = constrained ? 1000 / 30 : mediumPower ? 1000 / 45 : 0;
    renderer.setClearColor(0xdfe2e7, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(FOV, window.innerWidth / window.innerHeight, 0.1, 100);
    const animatedMaterials = [];
    const resources = [];

    function buildPortfolioTextures() {
      const solidCanvas = document.createElement('canvas');
      solidCanvas.width = textureWidth;
      solidCanvas.height = textureHeight;
      const outlineCanvas = document.createElement('canvas');
      outlineCanvas.width = textureWidth;
      outlineCanvas.height = textureHeight;
      const solidCtx = solidCanvas.getContext('2d');
      const outlineCtx = outlineCanvas.getContext('2d');
      const word = 'SHIVAM PANDEY';
      const fontSpec = '500 410px "Inter", "Helvetica Neue", Arial, sans-serif';
      const stretchX = 1.16;

      function renderText(ctx, outline) {
        ctx.clearRect(0, 0, textureWidth, textureHeight);
        ctx.save();
        ctx.scale(textureWidth / TEX_W, textureHeight / TEX_H);
        ctx.font = fontSpec;
        ctx.textBaseline = 'alphabetic';
        ctx.textAlign = 'left';
        const letters = word.split('');
        const tracking = -7;
        const widths = letters.map((letter) => ctx.measureText(letter).width);
        const totalW = widths.reduce((sum, width, index) => sum + width + (index < widths.length - 1 ? tracking : 0), 0);
        const metrics = ctx.measureText(word);
        const ascent = metrics.actualBoundingBoxAscent || 348;
        const descent = metrics.actualBoundingBoxDescent || 0;
        const baselineY = TEX_H * 0.5 + (ascent + descent) * 0.5 - descent;
        ctx.translate((TEX_W - totalW * stretchX) * 0.5, baselineY);
        ctx.scale(stretchX, 1);
        let cursorX = 0;
        letters.forEach((letter, index) => {
          if (outline) {
            ctx.strokeStyle = '#181b22';
            ctx.lineWidth = 6.5;
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.strokeText(letter, cursorX, 0);
          } else {
            ctx.fillStyle = '#181b22';
            ctx.fillText(letter, cursorX, 0);
          }
          cursorX += widths[index] + tracking;
        });
        ctx.restore();
      }

      renderText(solidCtx, false);
      renderText(outlineCtx, true);
      const anisotropy = renderer.capabilities.getMaxAnisotropy();
      const solidTex = new THREE.CanvasTexture(solidCanvas);
      const outlineTex = new THREE.CanvasTexture(outlineCanvas);
      [solidTex, outlineTex].forEach((texture) => {
        texture.anisotropy = anisotropy;
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texture.needsUpdate = true;
        resources.push(texture);
      });
      return { solidTex, outlineTex };
    }

    const vertexShader = `
      uniform float uTime;
      uniform float uFaceAngle;
      uniform float uWidth;
      uniform float uRadius;
      varying vec2 vUv;
      varying float vFaceCenterZ;
      void main() {
        vUv = uv;
        float uNorm = (position.x / uWidth) + 0.5;
        float yLocal = position.y;
        float speed = 0.29;
        float waveSpan = 0.44;
        float rawPhase = 6.28318530718 * (uTime * speed - uNorm * waveSpan);
        float phi = rawPhase - 0.16 * sin(4.0 * rawPhase);
        float alpha = phi + uFaceAngle;
        float s = sin(alpha);
        float c = cos(alpha);
        vec3 pos;
        pos.x = position.x;
        pos.y = uRadius * s + yLocal * c;
        pos.z = uRadius * c - yLocal * s;
        vFaceCenterZ = uRadius * c;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `;

    const fragmentShader = `
      uniform sampler2D uMap;
      uniform float uPass;
      uniform float uRedZ;
      varying vec2 vUv;
      varying float vFaceCenterZ;
      void main() {
        if (!gl_FrontFacing) discard;
        if (uPass < 0.5 && vFaceCenterZ >= uRedZ) discard;
        if (uPass > 0.5 && vFaceCenterZ < uRedZ) discard;
        vec4 tex = texture2D(uMap, vUv);
        if (tex.a < 0.01) discard;
        gl_FragColor = tex;
      }
    `;

    function createFaceMaterial(texture, faceAngle, passValue) {
      return new THREE.ShaderMaterial({
        uniforms: {
          uMap: { value: texture },
          uTime: { value: 0 },
          uFaceAngle: { value: faceAngle },
          uWidth: { value: BOX_WIDTH },
          uRadius: { value: HALF_SIDE },
          uPass: { value: passValue },
          uRedZ: { value: HALF_SIDE * 0.62 }
        },
        vertexShader,
        fragmentShader,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        side: THREE.FrontSide
      });
    }

    const faceGeo = new THREE.PlaneGeometry(BOX_WIDTH, FACE_HEIGHT, constrained ? 160 : mediumPower ? 180 : 260, constrained ? 10 : mediumPower ? 12 : 16);
    resources.push(faceGeo);
    const redGeo = new THREE.PlaneGeometry(2.9, 6.4);
    const redMat = new THREE.MeshBasicMaterial({
      color: 0xeb412a,
      transparent: true,
      opacity: 0.82,
      depthTest: false,
      depthWrite: false
    });
    resources.push(redGeo, redMat);
    const redBar = new THREE.Mesh(redGeo, redMat);
    redBar.position.set(0, 0, HALF_SIDE * 0.62);
    redBar.renderOrder = 2;
    scene.add(redBar);

    function initBox() {
      if (disposed || initialized) return;
      initialized = true;
      const { solidTex, outlineTex } = buildPortfolioTextures();
      const faces = [
        { texture: solidTex, angle: 0 },
        { texture: outlineTex, angle: Math.PI * 0.5 },
        { texture: solidTex, angle: Math.PI },
        { texture: outlineTex, angle: Math.PI * 1.5 }
      ];
      faces.forEach(({ texture, angle }) => {
        const backMat = createFaceMaterial(texture, angle, 0);
        const backMesh = new THREE.Mesh(faceGeo, backMat);
        backMesh.renderOrder = 1;
        scene.add(backMesh);
        const frontMat = createFaceMaterial(texture, angle, 1);
        const frontMesh = new THREE.Mesh(faceGeo, frontMat);
        frontMesh.renderOrder = 3;
        scene.add(frontMesh);
        animatedMaterials.push(backMat, frontMat);
        resources.push(backMat, frontMat);
      });
    }

    function handleResize() {
      const width = Math.max(1, canvas.clientWidth || window.innerWidth);
      const height = Math.max(1, canvas.clientHeight || window.innerHeight);
      const aspect = width / height;
      renderer.setSize(width, height, false);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(FOV * 0.5));
      const distForWidth = (BOX_WIDTH / 0.82) / (2 * aspect * tanHalfFov);
      const distForHeight = 8.4 / (2 * tanHalfFov);
      camera.position.set(0, 0, Math.max(distForWidth, distForHeight));
    }

    window.addEventListener('resize', handleResize);
    handleResize();
    const clock = new THREE.Clock();
    const fontReady = document.fonts ? document.fonts.ready : Promise.resolve();
    let fontTimeout;
    Promise.race([fontReady, new Promise((resolve) => { fontTimeout = window.setTimeout(resolve, 1500); })]).then(() => {
      if (disposed) return;
      initBox();
      started = true;
      if (visible && !document.hidden) animate();
    });

    // Only render while the hero is on screen and the tab is visible.
    let started = false;
    let visible = true;
    let lastRenderAt = 0;
    const animate = (now = 0) => {
      raf = 0;
      if (disposed || !visible || document.hidden) return;
      raf = window.requestAnimationFrame(animate);
      if (targetFrameMs && now - lastRenderAt < targetFrameMs) return;
      lastRenderAt = now;
      const time = clock.getElapsedTime();
      animatedMaterials.forEach((material) => { material.uniforms.uTime.value = time; });
      renderer.render(scene, camera);
    };
    const resume = () => {
      if (document.hidden) {
        if (raf) window.cancelAnimationFrame(raf);
        raf = 0;
        return;
      }
      if (started && !raf && visible) animate();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      resume();
    });
    observer.observe(canvas);
    document.addEventListener('visibilitychange', resume);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      window.clearTimeout(fontTimeout);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      document.removeEventListener('visibilitychange', resume);
      resources.forEach((resource) => resource.dispose?.());
      renderer.dispose();
      window.requestAnimationFrame(() => {
        if (!canvas.isConnected) renderer.forceContextLoss();
      });
    };
  }, []);

  return (
    <section className="hero" id="home" aria-label="Portfolio introduction">
      <ShapeGrid
        className="hero__shape-grid"
        shape="square"
        direction="diagonal"
        lineColor="rgba(24, 27, 34, 0.22)"
        hoverColor="#eb412a"
        hoverFillColor="#eb412a"
        fillOpacity={0.12}
        cellSize={42}
        speed={0.22}
        radius={2.1}
        trail={0.7}
        glow={0.28}
        fade={0.72}
        clickCascade
        intro
      />
      <canvas ref={canvasRef} className="hero__canvas" />
      <div className="hero__overlay">
        {/* <div className="hero__welcome">WELCOME<br />TO MY</div> */}
        <div className="hero__mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none">
            <path d="M32 4C41 4 56 17 56 32C56 47 41 60 32 60C23 60 8 47 8 32C8 17 23 4 32 4Z" stroke="currentColor" strokeWidth="3.6" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="3.4" />
            <line x1="32" y1="6" x2="32" y2="58" stroke="currentColor" strokeWidth="3.2" />
            <circle cx="32" cy="32" r="4.5" fill="currentColor" />
          </svg>
        </div>
        <div className="hero__footer-left">SHIVAM KUMAR PANDEY</div>
        <div className="hero__footer-right">FULL-STACK DEVELOPER</div>
        {[35.5, 64.5, 95.5].map((left) => <span key={`top-${left}`} className="hero__cross" style={{ left: `${left}%`, top: '8.5%' }} />)}
        {[35.5, 64.5, 95.5].map((left) => <span key={`bottom-${left}`} className="hero__cross" style={{ left: `${left}%`, top: '87%' }} />)}
        <a className="hero__scroll" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </div>
    </section>
  );
}
