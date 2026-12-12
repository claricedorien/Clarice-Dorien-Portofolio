import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import * as THREE from 'three';
import {
  getRoomItems,
  ROOM_ORDER,
  type RoomId,
} from '../data/portfolio';
import {
  clearArtworkCache,
  getArtworkCanvas,
  preloadRoomArtwork,
} from '../utils/artworkRenderer';

export const SMALL_SCREEN_QUERY =
  '(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)';

const R = 18;
const RIN = 12.2;
const H = 6.2;
const PW = 1.36;
const PH = (1.36 * 763) / 567;
const PY = 1.95;
const STEP = (Math.PI * 2) / 36;

interface Pose {
  th: number;
  r: number;
  yaw: number;
  y: number;
  pitch: number;
}

interface PrintMeta {
  printIndex: number;
  wall: 'outer' | 'inner';
  angle: number;
  slotIndex: number;
}

export interface Gallery3DHandle {
  stepArrow: (dir: 1 | -1) => void;
  focusPrintByIndex: (printIndex: number) => void;
  stepBack: () => void;
  getFocusedScreenRect: () => DOMRect | null;
  isFocused: () => boolean;
}

interface Gallery3DProps {
  room: RoomId;
  paused: boolean;
  onReady: () => void;
  onFocusChange: (printIndex: number | null) => void;
  onHoverPill: (pill: { visible: boolean; x: number; y: number }) => void;
  onOpenPrint: (printIndex: number, rect: DOMRect) => void;
}

const _pos = new THREE.Vector3();
const _tan = new THREE.Vector3();
const _norm = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _look = new THREE.Vector3();
const _corner = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function makeWallTexture(stops: Array<[number, string]>): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  for (const [pos, col] of stops) {
    grad.addColorStop(pos, col);
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloorTexture(
  inner: string,
  mid: string,
  outer: string,
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;
  const r0 = (512 * RIN) / R;
  const grad = ctx.createRadialGradient(512, 512, r0, 512, 512, 512);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.55, mid);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRadialTexture(
  innerColor: string,
  innerStop: number,
  outerColor: string,
): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(innerStop, innerColor);
  grad.addColorStop(1, outerColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function drawLabelCanvas(
  canvas: HTMLCanvasElement,
  room: RoomId,
  itemIndex: number,
): void {
  const item = getRoomItems(room)[itemIndex];
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 640, 260);
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#3A3550';
  ctx.font = '500 46px "Newsreader", Georgia, serif';
  ctx.fillText(item.client, 30, 82, 580);

  ctx.fillStyle = '#3A3550';
  ctx.font = 'italic 400 46px "Newsreader", Georgia, serif';
  ctx.fillText(item.title, 30, 150, 580);

  ctx.fillStyle = 'rgba(58, 53, 80, 0.7)';
  ctx.font = '400 26px "DM Mono", ui-monospace, monospace';
  ctx.fillText(
    `${item.year.toUpperCase()} · ${item.discipline.toUpperCase()}`,
    30,
    215,
    580,
  );
}

export const Gallery3D = forwardRef<Gallery3DHandle, Gallery3DProps>(
  function Gallery3D(
    { room, paused, onReady, onFocusChange, onHoverPill, onOpenPrint },
    ref,
  ) {
    const mountRef = useRef<HTMLDivElement | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isHoveringPrint, setIsHoveringPrint] = useState(false);

    const callbacksRef = useRef({
      onReady,
      onFocusChange,
      onHoverPill,
      onOpenPrint,
    });
    callbacksRef.current = {
      onReady,
      onFocusChange,
      onHoverPill,
      onOpenPrint,
    };

    const pausedRef = useRef(paused);
    pausedRef.current = paused;

    const roomRef = useRef<RoomId>(room);
    roomRef.current = room;

    const controllerRef = useRef<{
      stepArrow: (dir: 1 | -1) => void;
      focusPrintByIndex: (printIndex: number) => void;
      stepBack: () => void;
      getFocusedScreenRect: () => DOMRect | null;
      isFocused: () => boolean;
      applyRoom: (nextRoom: RoomId) => void;
    } | null>(null);

    useImperativeHandle(ref, () => ({
      stepArrow: (dir) => controllerRef.current?.stepArrow(dir),
      focusPrintByIndex: (idx) => controllerRef.current?.focusPrintByIndex(idx),
      stepBack: () => controllerRef.current?.stepBack(),
      getFocusedScreenRect: () =>
        controllerRef.current?.getFocusedScreenRect() ?? null,
      isFocused: () => controllerRef.current?.isFocused() ?? false,
    }));

    useEffect(() => {
      const container = mountRef.current;
      if (!container) return;

      const isSoftwareGl = detectSoftwareGl();
      const mqSmall = window.matchMedia(SMALL_SCREEN_QUERY);
      const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

      const isPortraitSmall = () =>
        mqSmall.matches && window.innerHeight > window.innerWidth;

      const getWalkOffsetD = () =>
        isPortraitSmall() ? 0.14 + 0.9 * STEP : 0.14;

      const getWalkPose = (th: number): Pose =>
        isPortraitSmall()
          ? { th, r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
          : { th, r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };

      const getFocusPose = (th: number, wall: 'outer' | 'inner'): Pose => {
        const ps = isPortraitSmall();
        if (wall === 'outer') {
          return {
            th,
            r: ps ? R - 5.2 : R - 4.26,
            yaw: Math.PI / 2,
            y: ps ? PY - 1.05 : PY - 0.52,
            pitch: 0,
          };
        }
        return {
          th,
          r: ps ? RIN + 5.2 : RIN + 4.26,
          yaw: -Math.PI / 2,
          y: ps ? PY - 1.05 : PY - 0.52,
          pitch: 0,
        };
      };

      const width = container.clientWidth || window.innerWidth;
      const height = container.clientHeight || window.innerHeight;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0xfff9ec);
      scene.fog = new THREE.Fog(0xfff9ec, 10, 46);

      const camera = new THREE.PerspectiveCamera(
        width >= height ? 56 : 70,
        width / height,
        0.05,
        100,
      );

      const renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
      );
      renderer.setSize(width, height);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NoToneMapping;

      const canvas = renderer.domElement;
      container.appendChild(canvas);

      scene.add(new THREE.HemisphereLight(0xfffdf6, 0xe9cfa6, 1.55));
      scene.add(new THREE.AmbientLight(0xfff6e6, 0.55));

      // Room palettes for all 5 gallery wings
      const roomThemes: Record<
        RoomId,
        {
          bg: number;
          ceiling: number;
          frame: number;
          outerWallTex: THREE.CanvasTexture;
          innerWallTex: THREE.CanvasTexture;
          floorTex: THREE.CanvasTexture;
        }
      > = {
        design: {
          bg: 0xfff9ec,
          ceiling: 0xfaf1e0,
          frame: 0xd3aa72,
          outerWallTex: makeWallTexture([
            [0, '#F5EBD8'],
            [0.2, '#FBF3E3'],
            [0.6, '#FBF3E3'],
            [0.86, '#F8EDD9'],
            [1, '#EFDFC4'],
          ]),
          innerWallTex: makeWallTexture([
            [0, '#F7EEDD'],
            [0.3, '#FFFAF0'],
            [0.8, '#FDF5E6'],
            [1, '#F1E1C6'],
          ]),
          floorTex: makeFloorTexture('#EDD6B0', '#F3E1C3', '#EFDAB8'),
        },
        uiux: {
          bg: 0xf4f2fa,
          ceiling: 0xebe8f5,
          frame: 0x7d769b,
          outerWallTex: makeWallTexture([
            [0, '#E7E3F3'],
            [0.2, '#F4F2FA'],
            [0.6, '#F7F5FC'],
            [0.86, '#ECE8F7'],
            [1, '#DFDAF0'],
          ]),
          innerWallTex: makeWallTexture([
            [0, '#EAE7F5'],
            [0.3, '#FAF9FE'],
            [0.8, '#F2EFFB'],
            [1, '#E2DDF0'],
          ]),
          floorTex: makeFloorTexture('#D7D2E6', '#E5E1F2', '#DDD8EC'),
        },
        social: {
          bg: 0xfff4ea,
          ceiling: 0xf9e9dc,
          frame: 0xc9966b,
          outerWallTex: makeWallTexture([
            [0, '#F4E1D2'],
            [0.2, '#FDF3EA'],
            [0.6, '#FEF6EE'],
            [0.86, '#F6E5D7'],
            [1, '#ECD4C2'],
          ]),
          innerWallTex: makeWallTexture([
            [0, '#F6E6D9'],
            [0.3, '#FFF8F2'],
            [0.8, '#FBF0E6'],
            [1, '#EED9C8'],
          ]),
          floorTex: makeFloorTexture('#E8CEB9', '#F2DEC9', '#EAD1BC'),
        },
        video: {
          bg: 0xf6efe8,
          ceiling: 0xede3da,
          frame: 0x6f5e53,
          outerWallTex: makeWallTexture([
            [0, '#E9DDD2'],
            [0.2, '#F5EFE9'],
            [0.6, '#F7F1EB'],
            [0.86, '#ECE1D7'],
            [1, '#DFD0C3'],
          ]),
          innerWallTex: makeWallTexture([
            [0, '#ECE1D7'],
            [0.3, '#FAF6F2'],
            [0.8, '#F3EAE2'],
            [1, '#E2D5C9'],
          ]),
          floorTex: makeFloorTexture('#D9C8B9', '#E7D8CA', '#DFCEBF'),
        },
        certificates: {
          bg: 0xfdf5f3,
          ceiling: 0xf9ebe8,
          frame: 0xb88b6c,
          outerWallTex: makeWallTexture([
            [0, '#F2E0DC'],
            [0.2, '#FBF0EE'],
            [0.6, '#FCF3F1'],
            [0.86, '#F6E6E3'],
            [1, '#ECD6D2'],
          ]),
          innerWallTex: makeWallTexture([
            [0, '#F5E5E2'],
            [0.3, '#FFF8F6'],
            [0.8, '#FAF0EE'],
            [1, '#EED9D5'],
          ]),
          floorTex: makeFloorTexture('#E8CFCB', '#F2DFDB', '#ECD6D2'),
        },
      };

      const initTheme = roomThemes[roomRef.current];
      scene.background = new THREE.Color(initTheme.bg);
      scene.fog = new THREE.Fog(initTheme.bg, 10, 46);

      const haloTex = makeRadialTexture(
        'rgba(255, 255, 255, 0.95)',
        0.35,
        'rgba(255, 255, 255, 0)',
      );
      const shadowTex = makeRadialTexture(
        'rgba(120, 90, 50, 0.28)',
        0.25,
        'rgba(120, 90, 50, 0)',
      );

      const outerGeo = new THREE.CylinderGeometry(R, R, H, 160, 1, true);
      const outerMat = new THREE.MeshBasicMaterial({
        map: initTheme.outerWallTex,
        side: THREE.BackSide,
      });
      const outerWall = new THREE.Mesh(outerGeo, outerMat);
      outerWall.position.y = 3.1;
      scene.add(outerWall);

      const innerGeo = new THREE.CylinderGeometry(RIN, RIN, H, 120, 1, true);
      const innerMat = new THREE.MeshBasicMaterial({
        map: initTheme.innerWallTex,
        side: THREE.FrontSide,
      });
      const innerPillar = new THREE.Mesh(innerGeo, innerMat);
      innerPillar.position.y = 3.1;
      scene.add(innerPillar);

      const floorGeo = new THREE.CircleGeometry(R, 160);
      const floorMat = new THREE.MeshBasicMaterial({
        map: initTheme.floorTex,
      });
      const floor = new THREE.Mesh(floorGeo, floorMat);
      floor.rotation.x = -Math.PI / 2;
      scene.add(floor);

      const ceilGeo = new THREE.CircleGeometry(R, 160);
      const ceilMat = new THREE.MeshBasicMaterial({
        color: initTheme.ceiling,
        side: THREE.BackSide,
      });
      const ceiling = new THREE.Mesh(ceilGeo, ceilMat);
      ceiling.rotation.x = -Math.PI / 2;
      ceiling.position.y = H;
      scene.add(ceiling);

      const haloGeo = new THREE.PlaneGeometry(2.1 * PW, 1.75 * PH);
      const haloMat = new THREE.MeshBasicMaterial({
        map: haloTex,
        transparent: true,
        depthWrite: false,
        fog: true,
      });

      const shadowGeo = new THREE.PlaneGeometry(1.25 * PW, 1.18 * PH);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      });

      const frameGeo = new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06);
      const frameMat = new THREE.MeshBasicMaterial({
        color: initTheme.frame,
      });

      const printGeo = new THREE.PlaneGeometry(PW, PH);
      const maxAniso = renderer.capabilities.getMaxAnisotropy();

      const maxItemCount = Math.max(
        ...ROOM_ORDER.map((r) => getRoomItems(r).length),
      );
      const artworkTextures: THREE.CanvasTexture[] = [];
      const printMats: THREE.MeshBasicMaterial[] = [];

      for (let i = 0; i < maxItemCount; i++) {
        const fallbackIdx = i % getRoomItems(roomRef.current).length;
        const tex = new THREE.CanvasTexture(
          getArtworkCanvas(fallbackIdx, roomRef.current),
        );
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        artworkTextures.push(tex);
        printMats.push(new THREE.MeshBasicMaterial({ map: tex }));
      }

      const labelGeo = new THREE.PlaneGeometry(0.92, (0.92 * 260) / 640);
      const labelCanvases: HTMLCanvasElement[] = [];
      const labelTextures: THREE.CanvasTexture[] = [];
      const labelMats: THREE.MeshBasicMaterial[] = [];

      for (let i = 0; i < maxItemCount; i++) {
        const c = document.createElement('canvas');
        c.width = 640;
        c.height = 260;
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        labelCanvases.push(c);
        labelTextures.push(tex);
        labelMats.push(
          new THREE.MeshBasicMaterial({
            map: tex,
            transparent: true,
            depthWrite: false,
          }),
        );
      }

      const printMeshes: THREE.Mesh[] = [];
      const outerPrintMeshes: THREE.Mesh[] = [];
      const wallSlots: Array<{
        printMesh: THREE.Mesh;
        labelMesh: THREE.Mesh;
        wall: 'outer' | 'inner';
        slotIndex: number;
      }> = [];

      const createPrintGroup = (
        radius: number,
        angle: number,
        printIndex: number,
        wall: 'outer' | 'inner',
        slotIndex: number,
      ) => {
        const group = new THREE.Group();
        const x = radius * Math.cos(angle);
        const z = radius * Math.sin(angle);
        group.position.set(x, 0, z);
        if (wall === 'outer') {
          group.lookAt(0, 0, 0);
        } else {
          group.lookAt(2 * x, 0, 2 * z);
        }

        const halo = new THREE.Mesh(haloGeo, haloMat);
        halo.position.set(0, PY + 0.05, 0.005);
        group.add(halo);

        const shadow = new THREE.Mesh(shadowGeo, shadowMat);
        shadow.position.set(0.05, PY - 0.06, 0.01);
        group.add(shadow);

        const frame = new THREE.Mesh(frameGeo, frameMat);
        frame.position.set(0, PY, 0.045);
        group.add(frame);

        const printMesh = new THREE.Mesh(printGeo, printMats[printIndex]);
        printMesh.position.set(0, PY, 0.077);
        const meta: PrintMeta = { printIndex, wall, angle, slotIndex };
        printMesh.userData = meta;
        group.add(printMesh);
        printMeshes.push(printMesh);
        if (wall === 'outer') {
          outerPrintMeshes.push(printMesh);
        }

        const label = new THREE.Mesh(labelGeo, labelMats[printIndex]);
        label.position.set(-PW / 2 + 0.46, PY - PH / 2 - 0.42, 0.02);
        group.add(label);

        wallSlots.push({ printMesh, labelMesh: label, wall, slotIndex });
        scene.add(group);
      };

      const initialCount = getRoomItems(roomRef.current).length;
      for (let s = 0; s < 36; s++) {
        const ang = (s * Math.PI * 2) / 36;
        createPrintGroup(17.98, ang, s % initialCount, 'outer', s);
      }

      for (let k = 0; k < 24; k++) {
        const ang = ((k + 0.5) * Math.PI * 2) / 24;
        createPrintGroup(
          12.22,
          ang,
          (k + Math.floor(initialCount / 2)) % initialCount,
          'inner',
          k,
        );
      }

      const startD = getWalkOffsetD();
      const baseWalk = getWalkPose(startD);
      const pose: Pose = {
        th: startD + 0.16,
        r: baseWalk.r - 0.35,
        yaw: baseWalk.yaw,
        y: baseWalk.y,
        pitch: baseWalk.pitch,
      };
      let walkTarget = startD;
      let focusedMesh: THREE.Mesh | null = null;

      interface GlideState {
        startTime: number;
        duration: number;
        from: Pose;
        to: Pose;
        onDone?: () => void;
      }
      let glide: GlideState | null = null;

      interface IntroState {
        active: boolean;
        startTime: number;
        duration: number;
        fromTh: number;
        fromR: number;
        toTh: number;
        toR: number;
      }
      const intro: IntroState = {
        active: false,
        startTime: 0,
        duration: 1400,
        fromTh: startD + 0.16,
        fromR: baseWalk.r - 0.35,
        toTh: startD,
        toR: baseWalk.r,
      };

      const applyPoseToCamera = () => {
        const { th, r, yaw, y, pitch } = pose;
        _pos.set(r * Math.cos(th), y, r * Math.sin(th));
        _tan.set(Math.sin(th), 0, -Math.cos(th));
        _norm.set(Math.cos(th), 0, Math.sin(th));
        _dir
          .copy(_tan)
          .multiplyScalar(Math.cos(yaw))
          .addScaledVector(_norm, Math.sin(yaw));
        _look.copy(_pos).add(_dir);
        _look.y += pitch;
        camera.position.copy(_pos);
        camera.lookAt(_look);
      };

      const computeMeshScreenRect = (mesh: THREE.Mesh): DOMRect => {
        mesh.updateWorldMatrix(true, false);
        camera.updateMatrixWorld();
        const halfW = PW / 2;
        const halfH = PH / 2;
        const corners = [
          [-halfW, halfH],
          [halfW, halfH],
          [halfW, -halfH],
          [-halfW, -halfH],
        ];
        let minX = Infinity;
        let minY = Infinity;
        let maxX = -Infinity;
        let maxY = -Infinity;
        const vw = container.clientWidth || window.innerWidth;
        const vh = container.clientHeight || window.innerHeight;
        for (const [cx, cy] of corners) {
          _corner.set(cx, cy, 0);
          mesh.localToWorld(_corner);
          _corner.project(camera);
          const sx = ((_corner.x + 1) / 2) * vw;
          const sy = (-(_corner.y - 1) / 2) * vh;
          if (sx < minX) minX = sx;
          if (sx > maxX) maxX = sx;
          if (sy < minY) minY = sy;
          if (sy > maxY) maxY = sy;
        }
        return new DOMRect(minX, minY, maxX - minX, maxY - minY);
      };

      let frameId = 0;
      let loopRunning = false;
      let lastNow = performance.now();
      let disposed = false;

      const updateSmallScreenPill = () => {
        if (!mqSmall.matches || !focusedMesh || pausedRef.current) return;
        const rect = computeMeshScreenRect(focusedMesh);
        callbacksRef.current.onHoverPill({
          visible: true,
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height * 0.55,
        });
      };

      const renderScene = () => {
        applyPoseToCamera();
        renderer.render(scene, camera);
        if (mqSmall.matches && focusedMesh && !pausedRef.current) {
          updateSmallScreenPill();
        }
      };

      const scheduleNext = () => {
        if (disposed) return;
        if (isSoftwareGl) {
          const gl = renderer.getContext() as WebGL2RenderingContext;
          const sync = gl.fenceSync
            ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0)
            : null;
          gl.flush();
          const poll = () => {
            if (disposed) {
              if (sync) gl.deleteSync(sync);
              return;
            }
            const state = sync
              ? gl.getSyncParameter(sync, gl.SYNC_STATUS)
              : gl.SIGNALED;
            if (state === gl.UNSIGNALED) {
              frameId = window.setTimeout(poll, 5);
            } else {
              if (sync) gl.deleteSync(sync);
              frameId = window.setTimeout(tick, 80);
            }
          };
          frameId = window.setTimeout(poll, 5);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };

      const needsAnimation = (): boolean => {
        if (intro.active || glide !== null) return true;
        if (!focusedMesh && Math.abs(walkTarget - pose.th) > 1e-5) return true;
        return false;
      };

      const wakeLoop = () => {
        if (disposed || loopRunning) return;
        loopRunning = true;
        lastNow = performance.now();
        scheduleNext();
      };

      function tick() {
        if (disposed) return;
        const now = performance.now();
        const dt = Math.min((now - lastNow) / 1000, 0.1);
        lastNow = now;

        if (intro.active) {
          const elapsed = now - intro.startTime;
          const t =
            intro.duration <= 0 ? 1 : Math.min(elapsed / intro.duration, 1);
          const ease = t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
          pose.th = intro.fromTh + (intro.toTh - intro.fromTh) * ease;
          pose.r = intro.fromR + (intro.toR - intro.fromR) * ease;
          walkTarget = pose.th;
          if (t >= 1) {
            intro.active = false;
            pose.th = intro.toTh;
            pose.r = intro.toR;
            walkTarget = intro.toTh;
          }
        } else if (glide) {
          const elapsed = now - glide.startTime;
          const t =
            glide.duration <= 0 ? 1 : Math.min(elapsed / glide.duration, 1);
          const eTh = 1 - Math.pow(1 - t, 4);
          const eYaw = 1 - Math.pow(1 - t, 2);
          const eCub = 1 - Math.pow(1 - t, 3);

          pose.th = glide.from.th + (glide.to.th - glide.from.th) * eTh;
          pose.yaw = glide.from.yaw + (glide.to.yaw - glide.from.yaw) * eYaw;
          pose.r = glide.from.r + (glide.to.r - glide.from.r) * eCub;
          pose.y = glide.from.y + (glide.to.y - glide.from.y) * eCub;
          pose.pitch =
            glide.from.pitch + (glide.to.pitch - glide.from.pitch) * eCub;

          if (t >= 1) {
            const doneCb = glide.onDone;
            glide = null;
            doneCb?.();
          }
        } else if (!focusedMesh) {
          if (mqReduced.matches) {
            pose.th = walkTarget;
          } else {
            const alpha = 1 - Math.exp(-dt / 0.36);
            pose.th += (walkTarget - pose.th) * alpha;
            if (Math.abs(walkTarget - pose.th) < 1e-5) {
              pose.th = walkTarget;
            }
          }
        }

        renderScene();

        if (needsAnimation()) {
          scheduleNext();
        } else {
          loopRunning = false;
        }
      }

      const startGlide = (to: Pose, onDone?: () => void) => {
        intro.active = false;
        const duration = mqReduced.matches ? 0 : 950;
        glide = {
          startTime: performance.now(),
          duration,
          from: { ...pose },
          to,
          onDone,
        };
        if (duration === 0) {
          Object.assign(pose, to);
          glide = null;
          onDone?.();
          renderScene();
        } else {
          wakeLoop();
        }
      };

      const focusMesh = (mesh: THREE.Mesh) => {
        const meta = mesh.userData as PrintMeta;
        focusedMesh = mesh;
        callbacksRef.current.onFocusChange(meta.printIndex);

        let destTh = meta.angle;
        while (destTh - pose.th > Math.PI) destTh -= Math.PI * 2;
        while (destTh - pose.th < -Math.PI) destTh += Math.PI * 2;

        const targetPose = getFocusPose(destTh, meta.wall);
        startGlide(targetPose, () => {
          updateSmallScreenPill();
        });
      };

      const stepBack = () => {
        if (!focusedMesh) return;
        focusedMesh = null;
        callbacksRef.current.onFocusChange(null);
        callbacksRef.current.onHoverPill({ visible: false, x: 0, y: 0 });
        setIsHoveringPrint(false);

        const destTh = pose.th + getWalkOffsetD();
        walkTarget = destTh;
        const targetPose = getWalkPose(destTh);
        startGlide(targetPose);
      };

      const stepArrow = (dir: 1 | -1) => {
        if (focusedMesh) {
          stepBack();
          return;
        }
        intro.active = false;
        const D = getWalkOffsetD();
        walkTarget = (Math.round((walkTarget - D) / STEP) - dir) * STEP + D;
        if (mqReduced.matches) {
          pose.th = walkTarget;
          renderScene();
        } else {
          wakeLoop();
        }
      };

      const focusPrintByIndex = (printIndex: number) => {
        let bestMesh = outerPrintMeshes[0];
        let bestDist = Infinity;
        for (const m of outerPrintMeshes) {
          const meta = m.userData as PrintMeta;
          if (meta.printIndex !== printIndex) continue;
          let candidate = meta.angle;
          while (candidate - pose.th > Math.PI) candidate -= Math.PI * 2;
          while (candidate - pose.th < -Math.PI) candidate += Math.PI * 2;
          const dist = Math.abs(candidate - pose.th);
          if (dist < bestDist) {
            bestDist = dist;
            bestMesh = m;
          }
        }
        if (bestMesh) {
          focusMesh(bestMesh);
        }
      };

      const refreshArtworkAndLabels = (activeRoom: RoomId) => {
        clearArtworkCache();
        const items = getRoomItems(activeRoom);
        const count = items.length;
        for (let i = 0; i < count; i++) {
          const newCanvas = getArtworkCanvas(i, activeRoom);
          artworkTextures[i].image = newCanvas;
          artworkTextures[i].needsUpdate = true;
          drawLabelCanvas(labelCanvases[i], activeRoom, i);
          labelTextures[i].needsUpdate = true;
        }
        for (const slot of wallSlots) {
          const itemIdx =
            slot.wall === 'outer'
              ? slot.slotIndex % count
              : (slot.slotIndex + Math.floor(count / 2)) % count;
          slot.printMesh.material = printMats[itemIdx];
          slot.labelMesh.material = labelMats[itemIdx];
          (slot.printMesh.userData as PrintMeta).printIndex = itemIdx;
        }
        preloadRoomArtwork(activeRoom, (idx, loadedCanvas) => {
          if (disposed || roomRef.current !== activeRoom) return;
          artworkTextures[idx].image = loadedCanvas;
          artworkTextures[idx].needsUpdate = true;
          renderScene();
        }).then(() => {
          if (disposed) return;
          const nextRoom =
            ROOM_ORDER[(ROOM_ORDER.indexOf(activeRoom) + 1) % ROOM_ORDER.length];
          preloadRoomArtwork(nextRoom);
        });
      };

      const applyRoom = (nextRoom: RoomId) => {
        const theme = roomThemes[nextRoom];
        scene.background = new THREE.Color(theme.bg);
        scene.fog = new THREE.Fog(theme.bg, 10, 46);
        outerMat.map = theme.outerWallTex;
        outerMat.needsUpdate = true;
        innerMat.map = theme.innerWallTex;
        innerMat.needsUpdate = true;
        floorMat.map = theme.floorTex;
        floorMat.needsUpdate = true;
        ceilMat.color.setHex(theme.ceiling);
        frameMat.color.setHex(theme.frame);

        refreshArtworkAndLabels(nextRoom);

        // Reset focus and step smoothly into the room entrance
        focusedMesh = null;
        glide = null;
        callbacksRef.current.onFocusChange(null);
        callbacksRef.current.onHoverPill({ visible: false, x: 0, y: 0 });
        setIsHoveringPrint(false);

        const D = getWalkOffsetD();
        const wp = getWalkPose(D);
        pose.yaw = wp.yaw;
        pose.y = wp.y;
        pose.pitch = wp.pitch;

        if (mqReduced.matches) {
          pose.th = D;
          pose.r = wp.r;
          walkTarget = D;
          renderScene();
        } else {
          intro.active = true;
          intro.startTime = performance.now();
          intro.duration = 950;
          intro.fromTh = D + 0.14;
          intro.fromR = wp.r - 0.28;
          intro.toTh = D;
          intro.toR = wp.r;
          pose.th = intro.fromTh;
          pose.r = intro.fromR;
          walkTarget = D;
          renderScene();
          wakeLoop();
        }
      };

      controllerRef.current = {
        stepArrow,
        focusPrintByIndex,
        stepBack,
        getFocusedScreenRect: () =>
          focusedMesh ? computeMeshScreenRect(focusedMesh) : null,
        isFocused: () => focusedMesh !== null,
        applyRoom,
      };

      let startedIntro = false;

      const tryStartIntro = () => {
        if (startedIntro || disposed) return;
        startedIntro = true;

        refreshArtworkAndLabels(roomRef.current);
        if (!isSoftwareGl) {
          renderer.compile(scene, camera);
        }

        const D = getWalkOffsetD();
        const wp = getWalkPose(D);

        if (mqReduced.matches) {
          pose.th = D;
          pose.r = wp.r;
          pose.yaw = wp.yaw;
          pose.y = wp.y;
          pose.pitch = wp.pitch;
          walkTarget = D;
          renderScene();
        } else {
          intro.active = true;
          intro.startTime = performance.now();
          intro.fromTh = D + 0.16;
          intro.fromR = wp.r - 0.35;
          intro.toTh = D;
          intro.toR = wp.r;
          pose.th = intro.fromTh;
          pose.r = intro.fromR;
          renderScene();
          wakeLoop();
        }

        callbacksRef.current.onReady();
      };

      const failsafeTimer = window.setTimeout(() => {
        tryStartIntro();
      }, 2500);

      document.fonts.ready.then(() => {
        if (disposed) return;
        tryStartIntro();
      });

      renderScene();

      const raycaster = new THREE.Raycaster();
      const pointerNdc = new THREE.Vector2();

      let pointerDown = false;
      let activePointerId = -1;
      let downX = 0;
      let downY = 0;
      let didDrag = false;
      let dragStartTarget = walkTarget;
      let lastHoverCheck = 0;

      const raycastPrints = (clientX: number, clientY: number) => {
        const rect = canvas.getBoundingClientRect();
        pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(printMeshes, false);
        return hits.length > 0 ? (hits[0].object as THREE.Mesh) : null;
      };

      const onWheel = (e: WheelEvent) => {
        if (pausedRef.current) return;
        e.preventDefault();
        if (focusedMesh) {
          stepBack();
          return;
        }
        intro.active = false;
        const delta = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
        walkTarget += -delta * 0.0016;
        if (mqReduced.matches) {
          pose.th = walkTarget;
          renderScene();
        } else {
          wakeLoop();
        }
      };

      const onPointerDown = (e: PointerEvent) => {
        if (pausedRef.current || e.button !== 0) return;
        pointerDown = true;
        activePointerId = e.pointerId;
        downX = e.clientX;
        downY = e.clientY;
        didDrag = false;
        dragStartTarget = walkTarget;
        try {
          container.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      };

      const onPointerMove = (e: PointerEvent) => {
        if (pausedRef.current) return;
        if (pointerDown && e.pointerId === activePointerId) {
          const dx = e.clientX - downX;
          const dy = e.clientY - downY;
          if (!didDrag && Math.hypot(dx, dy) > 6) {
            didDrag = true;
            setIsDragging(true);
            if (focusedMesh) {
              stepBack();
              dragStartTarget = walkTarget;
            }
          }
          if (didDrag && !focusedMesh) {
            intro.active = false;
            const sens = mqSmall.matches ? 0.0042 : 0.0022;
            const deltaPx = Math.abs(dx) > Math.abs(dy) ? dx : dy;
            walkTarget = dragStartTarget + deltaPx * sens;
            if (mqReduced.matches) {
              pose.th = walkTarget;
              renderScene();
            } else {
              wakeLoop();
            }
          }
          return;
        }

        if (mqSmall.matches) return;
        const now = performance.now();
        if (now - lastHoverCheck < 32) return;
        lastHoverCheck = now;

        const hit = raycastPrints(e.clientX, e.clientY);
        setIsHoveringPrint(hit !== null);

        if (focusedMesh && hit === focusedMesh) {
          callbacksRef.current.onHoverPill({
            visible: true,
            x: e.clientX,
            y: e.clientY,
          });
        } else {
          callbacksRef.current.onHoverPill({ visible: false, x: 0, y: 0 });
        }
      };

      const onPointerUp = (e: PointerEvent) => {
        if (!pointerDown || e.pointerId !== activePointerId) return;
        pointerDown = false;
        activePointerId = -1;
        setIsDragging(false);
        try {
          container.releasePointerCapture(e.pointerId);
        } catch {
          // ignore
        }

        if (didDrag || pausedRef.current) return;

        const hit = raycastPrints(e.clientX, e.clientY);
        if (hit) {
          if (focusedMesh && hit === focusedMesh) {
            const meta = focusedMesh.userData as PrintMeta;
            const rect = computeMeshScreenRect(focusedMesh);
            callbacksRef.current.onHoverPill({ visible: false, x: 0, y: 0 });
            callbacksRef.current.onOpenPrint(meta.printIndex, rect);
          } else {
            focusMesh(hit);
          }
        } else if (focusedMesh) {
          stepBack();
        }
      };

      const onPointerLeave = () => {
        if (!mqSmall.matches) {
          setIsHoveringPrint(false);
          callbacksRef.current.onHoverPill({ visible: false, x: 0, y: 0 });
        }
      };

      const onResize = () => {
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        camera.fov = w >= h ? 56 : 70;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(
          isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2),
        );

        if (!glide && !intro.active) {
          if (focusedMesh) {
            const meta = focusedMesh.userData as PrintMeta;
            const fp = getFocusPose(pose.th, meta.wall);
            pose.r = fp.r;
            pose.y = fp.y;
          } else {
            const wp = getWalkPose(pose.th);
            pose.r = wp.r;
            pose.yaw = wp.yaw;
            pose.y = wp.y;
            pose.pitch = wp.pitch;
          }
        }
        renderScene();
      };

      container.addEventListener('wheel', onWheel, { passive: false });
      container.addEventListener('pointerdown', onPointerDown);
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp);
      window.addEventListener('pointercancel', onPointerUp);
      container.addEventListener('pointerleave', onPointerLeave);
      window.addEventListener('resize', onResize);

      return () => {
        disposed = true;
        window.clearTimeout(failsafeTimer);
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);

        container.removeEventListener('wheel', onWheel);
        container.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        container.removeEventListener('pointerleave', onPointerLeave);
        window.removeEventListener('resize', onResize);

        outerGeo.dispose();
        outerMat.dispose();
        innerGeo.dispose();
        innerMat.dispose();
        floorGeo.dispose();
        floorMat.dispose();
        ceilGeo.dispose();
        ceilMat.dispose();
        Object.values(roomThemes).forEach((t) => {
          t.outerWallTex.dispose();
          t.innerWallTex.dispose();
          t.floorTex.dispose();
        });
        haloGeo.dispose();
        haloMat.dispose();
        haloTex.dispose();
        shadowGeo.dispose();
        shadowMat.dispose();
        shadowTex.dispose();
        frameGeo.dispose();
        frameMat.dispose();
        printGeo.dispose();
        printMats.forEach((m) => m.dispose());
        artworkTextures.forEach((t) => t.dispose());
        labelGeo.dispose();
        labelMats.forEach((m) => m.dispose());
        labelTextures.forEach((t) => t.dispose());

        renderer.dispose();
        if (canvas.parentNode === container) {
          container.removeChild(canvas);
        }
      };
    }, []);

    const prevRoomRef = useRef<RoomId>(room);
    useEffect(() => {
      if (prevRoomRef.current === room) return;
      prevRoomRef.current = room;
      controllerRef.current?.applyRoom(room);
    }, [room]);

    return (
      <main
        id="gallery"
        ref={mountRef}
        className={`${isDragging ? 'is-dragging' : ''} ${isHoveringPrint ? 'is-hovering-print' : ''}`}
        aria-label="Clarice Dorien 3D design portfolio gallery"
      />
    );
  },
);
