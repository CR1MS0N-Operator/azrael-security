"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import type {
  GlassMount,
  GlassShape,
  GlassSource,
  GlassSurfaceMount,
} from "glassen";

type GlobeVariant = "hero" | "page";

const routeAngles: Record<string, number> = {
  "/": 0,
  "/research": 38,
  "/projects": -52,
  "/about": -128,
  "/contact": 126,
};

const GLASS_SHAPE_RESOLUTION = 128;
const GLASS_MORPH_STEPS = 6;
const GLASS_MORPH_INTERVAL = 140;
const GLASS_SHAPE_HOLD = 2800;
const GLASS_REFRACTION = 150;

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

interface ShapeSpec {
  sides: number;
  rotation: number;
  scale: number;
}

// Crystal silhouettes, rotated so each keyframe reads as a distinct shape.
const GLASS_SHAPE_KEYS: ShapeSpec[] = [
  { sides: 3, rotation: -Math.PI / 2, scale: 0.4 },
  { sides: 4, rotation: Math.PI / 4, scale: 0.39 },
  { sides: 5, rotation: -Math.PI / 2, scale: 0.38 },
  { sides: 6, rotation: 0, scale: 0.37 },
];

function polygonRadius(theta: number, shape: ShapeSpec) {
  const sector = (Math.PI * 2) / shape.sides;
  const local = (((theta - shape.rotation + sector / 2) % sector) + sector) % sector - sector / 2;
  return shape.scale * Math.cos(Math.PI / shape.sides) / Math.cos(local);
}

function drawMorphShape(
  context: CanvasRenderingContext2D,
  size: number,
  from: ShapeSpec,
  to: ShapeSpec,
  amount: number,
) {
  const center = size / 2;
  context.fillStyle = "#fff";
  context.beginPath();
  for (let index = 0; index <= 240; index += 1) {
    const theta = (index / 240) * Math.PI * 2;
    const radius = size * (
      polygonRadius(theta, from) * (1 - amount) +
      polygonRadius(theta, to) * amount
    );
    const x = center + Math.cos(theta) * radius;
    const y = center + Math.sin(theta) * radius;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.closePath();
  context.fill();
}

function hash(x: number, y: number) {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function smooth(value: number) {
  return value * value * (3 - 2 * value);
}

function noise(x: number, y: number) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const a = hash(xi, yi);
  const b = hash(xi + 1, yi);
  const c = hash(xi, yi + 1);
  const d = hash(xi + 1, yi + 1);
  const u = smooth(xf);
  const v = smooth(yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function buildPoints(count: number) {
  return Array.from({ length: count }, (_, index) => {
    const y = 1 - (index / (count - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = index * GOLDEN;
    const lat = (Math.asin(y) * 180) / Math.PI;
    const lon = (((theta * 180) / Math.PI + 540) % 360) - 180;
    const land =
      noise(lat * 5.5 + 11, lon * 5.5 + 4) * 0.72 +
        noise(lat * 11 + 31, lon * 11 + 17) * 0.28 >
      0.66;
    return { lat, lon, land };
  });
}

function routeAngle(pathname: string) {
  if (pathname in routeAngles) return routeAngles[pathname];
  const section = Object.keys(routeAngles).find(
    (route) => route !== "/" && pathname.startsWith(route),
  );
  return section ? routeAngles[section] : routeAngles["/"];
}

const points = buildPoints(850);

interface ProjectedPoint {
  x: number;
  y: number;
  z: number;
}

interface GlobeProps {
  variant?: GlobeVariant;
}

export default function InteractiveGlobe({ variant = "page" }: GlobeProps) {
  const container = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const glassSurface = useRef<HTMLDivElement>(null);
  const glassCanvas = useRef<HTMLCanvasElement>(null);
  const glassContent = useRef<HTMLDivElement>(null);
  const glassLens = useRef<HTMLDivElement>(null);
  const glassVersion = useRef(0);
  const glassNotify = useRef<(() => void) | null>(null);
  const pathname = usePathname();
  const reduced = useReducedMotion() === true;
  const angle = useRef(variant === "hero" ? -18 : routeAngle(pathname));
  const tilt = useRef(-0.34);
  const velocity = useRef(0);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const pointer = useRef({ x: 0, y: 0, inside: false });
  const light = useRef(0);
  const beam = useRef({
    trail: [] as { x: number; y: number; life: number }[],
  });
  const route = useRef(pathname);
  route.current = pathname;

  useEffect(() => {
    const element = canvas.current;
    const inputElement = container.current;
    if (!element || !inputElement) return;
    const context = element.getContext("2d");
    if (!context) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let previous = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let inView = true;

    const resize = () => {
      const rect = element.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      element.width = Math.max(1, Math.round(width * dpr));
      element.height = Math.max(1, Math.round(height * dpr));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(performance.now());
    };

    const project = (lat: number, lon: number, rotation: number, radius: number, cx: number, cy: number, currentTilt: number): ProjectedPoint => {
      const phi = (lat * Math.PI) / 180;
      const lambda = ((lon + rotation) * Math.PI) / 180;
      const x = Math.cos(phi) * Math.sin(lambda);
      const y = Math.sin(phi);
      const z = Math.cos(phi) * Math.cos(lambda);
      const cosTilt = Math.cos(currentTilt);
      const sinTilt = Math.sin(currentTilt);
      const y2 = y * cosTilt - z * sinTilt;
      const z2 = y * sinTilt + z * cosTilt;
      return { x: cx + x * radius, y: cy + y2 * radius, z: z2 };
    };

    const strokeGraticule = (rotation: number, radius: number, cx: number, cy: number, glowAt: (x: number, y: number) => number) => {
      context.lineWidth = 0.65;
      const segment = (a: ProjectedPoint, b: ProjectedPoint, frontAlpha: number, backAlpha: number) => {
        const isFront = a.z > 0 && b.z > 0;
        const local = glowAt((a.x + b.x) / 2, (a.y + b.y) / 2);
        context.strokeStyle = isFront ? "rgba(255,126,142,0.52)" : "rgba(139,111,239,0.3)";
        context.globalAlpha = (isFront ? frontAlpha : backAlpha) * (0.4 + 0.6 * local);
        context.beginPath();
        context.moveTo(a.x, a.y);
        context.lineTo(b.x, b.y);
        context.stroke();
      };
      for (let lon = -180; lon < 180; lon += 30) {
        let previous: ProjectedPoint | null = null;
        for (let lat = -84; lat <= 84; lat += 6) {
          const point = project(lat, lon, rotation, radius, cx, cy, tilt.current);
          if (previous) segment(previous, point, 0.34, 0.1);
          previous = point;
        }
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        let previous: ProjectedPoint | null = null;
        for (let lon = -180; lon <= 180; lon += 12) {
          const point = project(lat, lon, rotation, radius, cx, cy, tilt.current);
          if (previous) segment(previous, point, 0.28, 0.08);
          previous = point;
        }
      }
      context.globalAlpha = 1;
    };

    const draw = (time: number, delta = 16) => {
      if (!width || !height) return;
      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * (variant === "hero" ? 0.43 : 0.44);
      const currentRoute = route.current;
      const target = routeAngle(currentRoute);

      const pointerInSphere =
        pointer.current.inside &&
        !dragging.current &&
        Math.hypot(pointer.current.x - cx, pointer.current.y - cy) <= radius * 1.04;
      const lightTarget = pointerInSphere ? 1 : 0;
      if (reduced) {
        light.current = lightTarget;
      } else {
        light.current += (lightTarget - light.current) * (variant === "hero" ? 0.075 : 0.12);
      }
      const illumination = light.current;
      const trail = beam.current.trail;
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        trail[i].life -= delta / 460;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }
      const glowAt = (x: number, y: number) => {
        if (illumination <= 0.01) return 0;
        let glow = 0;
        const consider = (px: number, py: number, sigma: number, weight: number) => {
          const dx = x - px;
          const dy = y - py;
          const q = (dx * dx + dy * dy) / (sigma * sigma);
          if (q < 9) glow = Math.max(glow, weight * Math.exp(-q));
        };
        if (pointerInSphere) consider(pointer.current.x, pointer.current.y, radius * 0.3, 1);
        const start = Math.max(0, trail.length - 12);
        for (let i = start; i < trail.length; i += 1) {
          const point = trail[i];
          consider(point.x, point.y, radius * (0.13 + 0.12 * point.life), 0.85 * point.life);
        }
        return Math.min(1, glow * illumination);
      };

      if (variant === "page") {
        if (reduced) {
          angle.current = target;
        } else {
          const drift = Math.sin(time / 4200) * 5;
          const desired = target + drift;
          let delta = ((desired - angle.current + 540) % 360) - 180;
          angle.current = (angle.current + delta * 0.055 + 360) % 360;
        }
      } else {
        const auto = dragging.current ? 0 : delta * 0.009;
        const inertia = dragging.current ? 0 : velocity.current;
        angle.current = (angle.current + auto + inertia) % 360;
        if (!dragging.current) velocity.current *= 0.95;
        tilt.current += (-0.34 - tilt.current) * 0.04;
      }

      const spin = (angle.current + 360) % 360;

      context.clearRect(0, 0, width, height);

      // Orbit rings and telemetry ticks.
      context.save();
      context.translate(cx, cy);
      const ringAlpha = variant === "hero" ? 1 : 0.72;
      const ring = (rx: number, ry: number, rotation: number, color: string, width: number, dash: number[] = []) => {
        context.save();
        context.rotate(rotation);
        context.strokeStyle = color;
        context.globalAlpha = ringAlpha;
        context.lineWidth = width;
        context.setLineDash(dash);
        context.beginPath();
        context.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        context.stroke();
        context.setLineDash([]);
        context.restore();
      };
      ring(radius * 1.08, radius * 1.08, 0, "rgba(139,111,239,0.34)", 1, [2, 10]);
      ring(radius * 1.035, radius * 1.035, 0, "rgba(200,208,220,0.3)", 0.8);
      ring(radius * 1.07, radius * 0.3, -0.56, "rgba(240,53,83,0.5)", 1.1, [2, 10]);
      ring(radius * 1.015, radius * 0.14, -0.56, "rgba(255,92,112,0.62)", 1.2);
      context.globalAlpha = ringAlpha;
      const orbitAngle = time / 9000;
      const satelliteX = Math.cos(orbitAngle) * radius * 1.07;
      const satelliteY = Math.sin(orbitAngle) * radius * 0.3;
      context.save();
      context.rotate(-0.56);
      context.fillStyle = "#f03553";
      context.beginPath();
      context.arc(satelliteX, satelliteY, 2.6, 0, Math.PI * 2);
      context.fill();
      context.restore();
      context.restore();

      context.strokeStyle = "rgba(200,208,220,0.34)";
      context.lineWidth = 0.8;
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        context.beginPath();
        context.moveTo(cx + Math.cos(a) * radius * 1.08, cy + Math.sin(a) * radius * 1.08);
        context.lineTo(cx + Math.cos(a) * radius * 1.14, cy + Math.sin(a) * radius * 1.14);
        context.stroke();
      }

      // Sphere body.
      const glow = context.createRadialGradient(cx - radius * 0.35, cy - radius * 0.4, radius * 0.1, cx, cy, radius * 1.08);
      glow.addColorStop(0, "rgba(240,53,83,0.3)");
      glow.addColorStop(0.52, "rgba(120,26,42,0.12)");
      glow.addColorStop(1, "rgba(9,9,11,0)");
      context.fillStyle = glow;
      context.beginPath();
      context.arc(cx, cy, radius * 1.08, 0, Math.PI * 2);
      context.fill();

      const purpleGlow = context.createRadialGradient(cx + radius * 0.42, cy + radius * 0.46, radius * 0.08, cx, cy, radius * 1.16);
      purpleGlow.addColorStop(0, "rgba(139,111,239,0.2)");
      purpleGlow.addColorStop(0.55, "rgba(76,52,140,0.08)");
      purpleGlow.addColorStop(1, "rgba(9,9,11,0)");
      context.fillStyle = purpleGlow;
      context.beginPath();
      context.arc(cx, cy, radius * 1.16, 0, Math.PI * 2);
      context.fill();

      const sphere = context.createRadialGradient(cx - radius * 0.3, cy - radius * 0.35, radius * 0.08, cx, cy, radius);
      sphere.addColorStop(0, "#120608");
      sphere.addColorStop(0.38, "#080508");
      sphere.addColorStop(0.82, "#030306");
      sphere.addColorStop(1, "#0b0710");
      context.fillStyle = sphere;
      context.beginPath();
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "rgba(255,100,118,0.75)";
      context.lineWidth = variant === "hero" ? 1.4 : 1;
      context.stroke();

      context.save();
      context.beginPath();
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.clip();
      if (illumination > 0.01) {
        const paintGlow = (x: number, y: number, size: number, alpha: number) => {
          const glowRadius = radius * size;
          const glowGradient = context.createRadialGradient(x, y, 0, x, y, glowRadius);
          glowGradient.addColorStop(0, `rgba(255,74,102,${0.7 * illumination * alpha})`);
          glowGradient.addColorStop(0.45, `rgba(240,53,83,${0.42 * illumination * alpha})`);
          glowGradient.addColorStop(1, "rgba(139,92,246,0)");
          context.fillStyle = glowGradient;
          context.beginPath();
          context.arc(x, y, glowRadius, 0, Math.PI * 2);
          context.fill();
        };
        if (pointerInSphere) paintGlow(pointer.current.x, pointer.current.y, 0.28, 1);
        if (trail.length > 1) {
          const headX = pointerInSphere ? pointer.current.x : trail[trail.length - 1].x;
          const headY = pointerInSphere ? pointer.current.y : trail[trail.length - 1].y;
          const tail = trail[0];
          if (Math.hypot(headX - tail.x, headY - tail.y) > 8) {
            const beamGradient = context.createLinearGradient(tail.x, tail.y, headX, headY);
            beamGradient.addColorStop(0, "rgba(139,92,246,0)");
            beamGradient.addColorStop(0.3, `rgba(139,92,246,${0.28 * illumination})`);
            beamGradient.addColorStop(0.72, `rgba(240,53,83,${0.5 * illumination})`);
            beamGradient.addColorStop(1, `rgba(255,74,102,${0.78 * illumination})`);
            context.save();
            context.strokeStyle = beamGradient;
            context.lineWidth = radius * 0.1;
            context.lineCap = "round";
            context.lineJoin = "round";
            context.beginPath();
            context.moveTo(tail.x, tail.y);
            for (const point of trail) context.lineTo(point.x, point.y);
            context.lineTo(headX, headY);
            context.stroke();
            context.restore();
          }
        } else if (trail.length === 1) {
          paintGlow(trail[0].x, trail[0].y, 0.2, 0.7 * trail[0].life);
        }
      }
      strokeGraticule(spin, radius, cx, cy, glowAt);

      for (const point of points) {
        const projected = project(point.lat, point.lon, spin, radius, cx, cy, tilt.current);
        if (projected.z <= 0.02 || !point.land) continue;
        const depth = Math.min(1, Math.max(0.25, projected.z));
        const mix = hash(Math.round(point.lat * 8), Math.round(point.lon * 8));
        const rgb = mix < 0.68 ? "255,96,118" : "155,127,245";
        const localGlow = glowAt(projected.x, projected.y);
        context.fillStyle = `rgba(${rgb},${(0.16 + depth * 0.48) * (0.55 + 0.45 * localGlow)})`;
        context.beginPath();
        context.arc(projected.x, projected.y, variant === "hero" ? 1.25 : 1, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();

      glassVersion.current += 1;
      glassNotify.current?.();
    };

    const loop = (time: number) => {
      const delta = Math.min(48, time - previous);
      previous = time;
      if (inView || dragging.current) draw(time, delta);
      frame = requestAnimationFrame(loop);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      dragging.current = true;
      pointer.current.inside = true;
      last.current = { x: event.clientX, y: event.clientY };
      if (reduced) return;
      // Glassen captures and preventDefault only for hits inside its current mask.
      // Capture the remaining presses here so outer-ring drags still release outside the globe.
      if (!event.defaultPrevented) {
        try {
          inputElement.setPointerCapture(event.pointerId);
        } catch {
          // Synthetic and older pointer events may not have an active capture target.
        }
      }
      inputElement.style.cursor = "grabbing";
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (dragging.current) {
        const dx = event.clientX - last.current.x;
        const dy = event.clientY - last.current.y;
        if (!reduced) {
          angle.current = (angle.current + dx * 0.42 + 360) % 360;
          tilt.current = Math.max(-0.62, Math.min(0.22, tilt.current + dy * 0.0022));
          velocity.current = dx * 0.24;
        }
        last.current = { x: event.clientX, y: event.clientY };
        return;
      }
      pointer.current = { x, y, inside: true };
      const beamTrail = beam.current.trail;
      const lastBeam = beamTrail[beamTrail.length - 1];
      if (!lastBeam || Math.hypot(x - lastBeam.x, y - lastBeam.y) > 4) {
        beamTrail.push({ x, y, life: 1 });
        if (beamTrail.length > 18) beamTrail.shift();
      }
      inputElement.style.cursor = "grab";
      if (reduced) draw(performance.now());
    };

    const onPointerCancel = () => {
      dragging.current = false;
      inputElement.style.cursor = "grab";
    };

    const onPointerLeave = () => {
      pointer.current.inside = false;
      if (!dragging.current) inputElement.style.cursor = "grab";
      if (reduced) draw(performance.now());
    };

    const onPointerUp = () => {
      if (!dragging.current) return;
      dragging.current = false;
      inputElement.style.cursor = "grab";
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    const visibility = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px" },
    );
    visibility.observe(element);
    inputElement.addEventListener("pointerdown", onPointerDown);
    inputElement.addEventListener("pointermove", onPointerMove);
    inputElement.addEventListener("pointerup", onPointerUp);
    inputElement.addEventListener("pointercancel", onPointerCancel);
    inputElement.addEventListener("pointerleave", onPointerLeave);

    if (reduced) {
      draw(performance.now());
    } else {
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      visibility.disconnect();
      inputElement.removeEventListener("pointerdown", onPointerDown);
      inputElement.removeEventListener("pointermove", onPointerMove);
      inputElement.removeEventListener("pointerup", onPointerUp);
      inputElement.removeEventListener("pointercancel", onPointerCancel);
      inputElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [pathname, reduced, variant]);

  useEffect(() => {
    if (variant !== "hero" || reduced) return;
    const sourceCanvas = canvas.current;
    const surfaceElement = glassSurface.current;
    const surfaceCanvas = glassCanvas.current;
    const contentElement = glassContent.current;
    const lensElement = glassLens.current;
    if (!sourceCanvas || !surfaceElement || !surfaceCanvas || !contentElement || !lensElement) {
      return;
    }
    if (!document.createElement("canvas").getContext("webgl2")) return;

    let disposed = false;
    let surface: GlassSurfaceMount | null = null;
    let lensMount: GlassMount | null = null;
    let shapeTimer = 0;
    const shapeMorphs: GlassShape[][] = [];
    const mounts: GlassMount[] = [];
    const source: GlassSource = {
      sample: () => ({
        image: sourceCanvas,
        version: glassVersion.current,
        sampling: "linear",
      }),
      subscribe(notify) {
        glassNotify.current = notify;
        return () => {
          if (glassNotify.current === notify) glassNotify.current = null;
        };
      },
    };

    const destroyShapes = () => {
      while (shapeMorphs.length) {
        for (const shape of shapeMorphs.pop() ?? []) shape.destroy();
      }
    };

    const destroy = () => {
      if (shapeTimer) {
        window.clearTimeout(shapeTimer);
        shapeTimer = 0;
      }
      lensMount = null;
      sourceCanvas.classList.remove("globe-source-copied");
      surfaceElement.classList.remove("glassen-active");
      while (mounts.length) mounts.pop()?.destroy();
      surface?.destroy();
      surface = null;
      destroyShapes();
    };

    const mount = async () => {
      try {
        const { createGlassSurface, createMaskShape, initGlass } = await import("glassen");
        await initGlass("/glassen/goo_core_bg.wasm");
        if (disposed) return;

        for (let transition = 0; transition < GLASS_SHAPE_KEYS.length; transition += 1) {
          const from = GLASS_SHAPE_KEYS[transition];
          const to = GLASS_SHAPE_KEYS[(transition + 1) % GLASS_SHAPE_KEYS.length];
          const frames: GlassShape[] = [];
          try {
            for (let step = 0; step < GLASS_MORPH_STEPS; step += 1) {
              const amount = smooth(step / (GLASS_MORPH_STEPS - 1));
              frames.push(await createMaskShape({
                resolution: GLASS_SHAPE_RESOLUTION,
                draw(context, size) {
                  drawMorphShape(context, size, from, to, amount);
                },
              }));
            }
          } catch (error) {
            for (const shape of frames) shape.destroy();
            throw error;
          }
          shapeMorphs.push(frames);
        }
        if (disposed) {
          destroyShapes();
          return;
        }

        const nextSurface = await createGlassSurface(surfaceCanvas, {
          onError: (error) => console.warn("Glassen globe render error:", error),
        });
        if (disposed) {
          surface = nextSurface;
          destroy();
          return;
        }
        surface = nextSurface;
        mounts.push(surface.addContent(contentElement, { source }));
        lensMount = surface.add(lensElement, {
          appearance: "dark",
          dispersion: 5,
          highlights: 1.2,
          refraction: GLASS_REFRACTION,
          shadow: 1.4,
          shape: shapeMorphs[0][0],
        });
        mounts.push(lensMount);

        let transition = 0;
        let morphStep = 1;
        const advanceShape = () => {
          if (disposed || !lensMount) return;
          lensMount.update({ shape: shapeMorphs[transition][morphStep] });
          morphStep += 1;
          if (morphStep >= shapeMorphs[transition].length) {
            morphStep = 0;
            transition = (transition + 1) % shapeMorphs.length;
            shapeTimer = window.setTimeout(advanceShape, GLASS_SHAPE_HOLD);
          } else {
            shapeTimer = window.setTimeout(advanceShape, GLASS_MORPH_INTERVAL);
          }
        };
        shapeTimer = window.setTimeout(advanceShape, GLASS_SHAPE_HOLD);

        await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
        if (disposed) {
          destroy();
          return;
        }
        surfaceElement.classList.add("glassen-active");
        sourceCanvas.classList.add("globe-source-copied");
      } catch (error) {
        console.warn("Glassen globe unavailable; using the canvas fallback:", error);
        destroy();
      }
    };

    void mount();
    return () => {
      disposed = true;
      destroy();
    };
  }, [reduced, variant]);

  return (
    <div ref={container} className={`interactive-globe interactive-globe-${variant}`}>
      <canvas ref={canvas} aria-hidden="true" />
      {variant === "hero" && (
        <div ref={glassSurface} className="globe-glass goop-orb-surface" aria-hidden="true">
          <canvas ref={glassCanvas} />
          <div ref={glassContent} className="globe-glass-content goop-orb-scene-content" />
          <div ref={glassLens} className="globe-glass-lens goop-orb" />
        </div>
      )}
      {variant === "hero" && (
        <span className="globe-hint" aria-hidden="true">
          <span className="globe-hint-drag">Drag to rotate · </span>hover to light
        </span>
      )}
    </div>
  );
}
