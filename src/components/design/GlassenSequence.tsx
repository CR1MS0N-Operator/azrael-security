"use client";

import { useEffect, useRef, useState } from "react";
import type {
  GlassMount,
  GlassShape,
  GlassSource,
  GlassSurfaceMount,
} from "glassen";
import {
  GLASS_SHAPE_ORDER,
  createShapeDistanceField,
  drawMorphedMask,
  drawShapeSilhouette,
  paintSequenceSource,
  paintStaticFallback,
  type GlassShapeId,
  type ShapeDistanceField,
} from "@/lib/glassShapes";

const KEY_SHAPE_RESOLUTION = 384;
const MORPH_SHAPE_RESOLUTION = 192;
const SOURCE_RESOLUTION = 768;
const MORPH_STEPS = 10;
const MORPH_INTERVAL = 88;
const SHAPE_HOLD = 2600;

function smooth(value: number) {
  return value * value * (3 - 2 * value);
}

function yieldToBrowser() {
  return new Promise<void>((resolve) => {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(() => resolve(), { timeout: 40 });
    } else {
      window.setTimeout(resolve, 0);
    }
  });
}

export default function GlassenSequence() {
  const root = useRef<HTMLDivElement>(null);
  const fallbackCanvas = useRef<HTMLCanvasElement>(null);
  const surfaceElement = useRef<HTMLDivElement>(null);
  const surfaceCanvas = useRef<HTMLCanvasElement>(null);
  const lensElement = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const canvas = fallbackCanvas.current;
    if (!canvas) return;

    const paint = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const size = Math.max(1, Math.round(rect.width * dpr));
      if (canvas.width !== size) canvas.width = size;
      if (canvas.height !== size) canvas.height = size;
      const context = canvas.getContext("2d");
      if (!context) return;
      paintStaticFallback(context, size);
    };

    paint();
    const observer = new ResizeObserver(paint);
    observer.observe(canvas);
    let cancelled = false;
    void document.fonts?.ready.then(() => {
      if (!cancelled) paint();
    });
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const rootElement = root.current;
    const surface = surfaceElement.current;
    const surfaceGL = surfaceCanvas.current;
    const lens = lensElement.current;
    if (!rootElement || !surface || !surfaceGL || !lens) return;
    if (reduced) {
      rootElement.dataset.glassen = "reduced";
      return;
    }

    rootElement.dataset.glassen = "pending";
    if (!document.createElement("canvas").getContext("webgl2")) {
      rootElement.dataset.glassen = "fallback";
      return;
    }

    let disposed = false;
    let shapeTimer = 0;
    let glassSurface: GlassSurfaceMount | null = null;
    let lensMount: GlassMount | null = null;
    let sourceNotify: (() => void) | null = null;
    let sourceVersion = 0;
    let currentIndex = 0;
    let nextIndex = 1;
    let morphStep = 0;
    let transitionFrames: GlassShape[] = [];
    let buildingTransition: Promise<void> | null = null;
    const createdShapes = new Set<GlassShape>();
    const fields = new Map<GlassShapeId, ShapeDistanceField>();

    const sourceCanvas = document.createElement("canvas");
    sourceCanvas.width = SOURCE_RESOLUTION;
    sourceCanvas.height = SOURCE_RESOLUTION;
    const sourceContext = sourceCanvas.getContext("2d");
    if (!sourceContext) {
      rootElement.dataset.glassen = "fallback";
      return;
    }

    const endpointMaskCanvas = document.createElement("canvas");
    endpointMaskCanvas.width = KEY_SHAPE_RESOLUTION;
    endpointMaskCanvas.height = KEY_SHAPE_RESOLUTION;
    const endpointMaskContext = endpointMaskCanvas.getContext("2d");
    const morphMaskCanvas = document.createElement("canvas");
    morphMaskCanvas.width = MORPH_SHAPE_RESOLUTION;
    morphMaskCanvas.height = MORPH_SHAPE_RESOLUTION;
    const morphMaskContext = morphMaskCanvas.getContext("2d");
    if (!endpointMaskContext || !morphMaskContext) {
      rootElement.dataset.glassen = "fallback";
      return;
    }

    const paintSource = (
      from: GlassShapeId,
      to: GlassShapeId,
      amount: number,
    ) => {
      paintSequenceSource(
        sourceContext,
        SOURCE_RESOLUTION,
        from,
        to,
        amount,
      );
      const fromField = fields.get(from);
      const toField = fields.get(to);
      if (fromField && toField) {
        let maskCanvas = endpointMaskCanvas;
        if (amount <= 0 || amount >= 1 || from === to) {
          endpointMaskContext.clearRect(
            0,
            0,
            KEY_SHAPE_RESOLUTION,
            KEY_SHAPE_RESOLUTION,
          );
          drawShapeSilhouette(
            endpointMaskContext,
            KEY_SHAPE_RESOLUTION,
            amount >= 1 ? to : from,
          );
        } else {
          maskCanvas = morphMaskCanvas;
          drawMorphedMask(
            morphMaskContext,
            MORPH_SHAPE_RESOLUTION,
            fromField,
            toField,
            amount,
          );
        }
        sourceContext.save();
        sourceContext.setTransform(1, 0, 0, 1, 0, 0);
        sourceContext.globalCompositeOperation = "destination-in";
        sourceContext.imageSmoothingEnabled = true;
        sourceContext.drawImage(
          maskCanvas,
          0,
          0,
          SOURCE_RESOLUTION,
          SOURCE_RESOLUTION,
        );
        sourceContext.restore();
      }
      sourceVersion += 1;
      sourceNotify?.();
    };

    const source: GlassSource = {
      sample: () => ({
        image: sourceCanvas,
        version: sourceVersion,
        sampling: "linear",
      }),
      subscribe(notify) {
        sourceNotify = notify;
        return () => {
          if (sourceNotify === notify) sourceNotify = null;
        };
      },
    };

    paintSource("shield", "shield", 0);

    const destroyShapes = () => {
      for (const shape of createdShapes) shape.destroy();
      createdShapes.clear();
    };

    const destroyGlass = () => {
      if (shapeTimer) {
        window.clearTimeout(shapeTimer);
        shapeTimer = 0;
      }
      lensMount?.destroy();
      lensMount = null;
      glassSurface?.destroy();
      glassSurface = null;
      surface.classList.remove("glassen-active");
      rootElement.classList.remove("glassen-active");
      if (rootElement.dataset.glassen === "active") {
        rootElement.dataset.glassen = "fallback";
      }
    };

    const mount = async () => {
      try {
        const { createGlassSurface, createMaskShape, initGlass } = await import(
          "glassen"
        );
        await initGlass("/glassen/goo_core_bg.wasm");
        if (document.fonts) await document.fonts.ready;
        if (disposed) return;

        for (const id of GLASS_SHAPE_ORDER) {
          fields.set(id, createShapeDistanceField(id, MORPH_SHAPE_RESOLUTION));
          await yieldToBrowser();
          if (disposed) return;
        }
        paintSource("shield", "shield", 0);

        const track = (shape: GlassShape) => {
          createdShapes.add(shape);
          return shape;
        };
        const createMorphShape = async (
          from: GlassShapeId,
          to: GlassShapeId,
          amount: number,
        ) => {
          const fromField = fields.get(from);
          const toField = fields.get(to);
          if (!fromField || !toField) {
            throw new Error("A glass shape distance field is missing.");
          }
          await yieldToBrowser();
          const shape = await createMaskShape({
            resolution: MORPH_SHAPE_RESOLUTION,
            draw(context, size) {
              drawMorphedMask(context, size, fromField, toField, amount);
            },
          });
          if (disposed) {
            shape.destroy();
            throw new Error("Glassen hero was disposed during shape creation.");
          }
          return track(shape);
        };

        const keyShapes = new Map<GlassShapeId, GlassShape>();
        const createKeyShape = async (id: GlassShapeId) => {
          const cached = keyShapes.get(id);
          if (cached) return cached;
          await yieldToBrowser();
          const shape = await createMaskShape({
            resolution: KEY_SHAPE_RESOLUTION,
            draw(context, size) {
              drawShapeSilhouette(context, size, id);
            },
          });
          if (disposed) {
            shape.destroy();
            throw new Error("Glassen hero was disposed during shape creation.");
          }
          keyShapes.set(id, track(shape));
          return shape;
        };

        const transitionCache = new Map<string, GlassShape[]>();
        const transitionKey = (fromIndex: number, toIndex: number) =>
          `${fromIndex}:${toIndex}`;
        const buildTransition = async (fromIndex: number, toIndex: number) => {
          const key = transitionKey(fromIndex, toIndex);
          const cached = transitionCache.get(key);
          if (cached) return cached;

          const frames: GlassShape[] = [];
          const from = GLASS_SHAPE_ORDER[fromIndex];
          const to = GLASS_SHAPE_ORDER[toIndex];
          for (let step = 1; step < MORPH_STEPS; step += 1) {
            frames.push(await createMorphShape(from, to, smooth(step / MORPH_STEPS)));
            if (disposed) return frames;
          }
          frames.push(await createKeyShape(to));
          transitionCache.set(key, frames);
          return frames;
        };

        const discardIntermediates = (frames: GlassShape[]) => {
          const endpoints = new Set(keyShapes.values());
          for (const shape of frames) {
            if (!endpoints.has(shape)) {
              shape.destroy();
              createdShapes.delete(shape);
            }
          }
        };

        const prepareTransition = () => {
          if (transitionFrames.length || buildingTransition) return;
          buildingTransition = buildTransition(currentIndex, nextIndex)
            .then((frames) => {
              buildingTransition = null;
              if (disposed) {
                discardIntermediates(frames);
                return;
              }
              transitionFrames = frames;
            })
            .catch((error) => {
              buildingTransition = null;
              if (!disposed) {
                console.warn("Glassen morph shape preparation failed:", error);
              }
            });
        };

        const initialShape = await createKeyShape("shield");
        if (disposed) return;

        const nextSurface = await createGlassSurface(surfaceGL, {
          onError: (error) => console.warn("Glassen hero render error:", error),
        });
        if (disposed) {
          nextSurface.destroy();
          return;
        }
        glassSurface = nextSurface;
        lensMount = glassSurface.add(lens, {
          appearance: "dark",
          dispersion: 0,
          highlights: 0.55,
          interactive: false,
          refraction: 36,
          shadow: 0,
          shape: initialShape,
          source,
        });

        const advanceShape = () => {
          if (disposed || !lensMount) return;
          if (!transitionFrames.length) {
            prepareTransition();
            shapeTimer = window.setTimeout(advanceShape, 120);
            return;
          }

          lensMount.update({ shape: transitionFrames[morphStep] });
          paintSource(
            GLASS_SHAPE_ORDER[currentIndex],
            GLASS_SHAPE_ORDER[nextIndex],
            smooth((morphStep + 1) / MORPH_STEPS),
          );
          morphStep += 1;

          if (morphStep >= transitionFrames.length) {
            transitionFrames = [];
            morphStep = 0;
            currentIndex = nextIndex;
            nextIndex = (nextIndex + 1) % GLASS_SHAPE_ORDER.length;
            rootElement.dataset.shape = GLASS_SHAPE_ORDER[currentIndex];
            prepareTransition();
            shapeTimer = window.setTimeout(advanceShape, SHAPE_HOLD);
          } else {
            shapeTimer = window.setTimeout(advanceShape, MORPH_INTERVAL);
          }
        };

        rootElement.dataset.glassen = "active";
        rootElement.dataset.shape = "shield";
        surface.classList.add("glassen-active");
        rootElement.classList.add("glassen-active");
        prepareTransition();
        shapeTimer = window.setTimeout(advanceShape, SHAPE_HOLD);
      } catch (error) {
        if (!disposed) {
          console.warn("Glassen hero unavailable; using the canvas fallback:", error);
        }
        destroyGlass();
      }
    };

    void mount();
    return () => {
      disposed = true;
      destroyGlass();
      destroyShapes();
    };
  }, [reduced]);

  return (
    <div
      ref={root}
      className="glassen-sequence"
      role="img"
      aria-label="Morphing glass emblems cycling through a shield, crossed daggers, Azrael wings, a cyber lock, and the word CR1MS0N"
    >
      <canvas ref={fallbackCanvas} className="glassen-fallback" aria-hidden="true" />
      <div ref={surfaceElement} className="glassen-surface goop-orb-surface" aria-hidden="true">
        <canvas ref={surfaceCanvas} />
        <div ref={lensElement} className="glassen-lens goop-orb" />
      </div>
    </div>
  );
}
