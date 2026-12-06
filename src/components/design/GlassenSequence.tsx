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

const SHAPE_RESOLUTION = 384;
const SOURCE_RESOLUTION = 768;
const MORPH_STEPS = 10;
const MORPH_INTERVAL = 88;
const SHAPE_HOLD = 2600;

function smooth(value: number) {
  return value * value * (3 - 2 * value);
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

    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = SHAPE_RESOLUTION;
    maskCanvas.height = SHAPE_RESOLUTION;
    const maskContext = maskCanvas.getContext("2d");
    if (!maskContext) {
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
        if (amount <= 0 || amount >= 1 || from === to) {
          maskContext.clearRect(0, 0, SHAPE_RESOLUTION, SHAPE_RESOLUTION);
          drawShapeSilhouette(
            maskContext,
            SHAPE_RESOLUTION,
            amount >= 1 ? to : from,
          );
        } else {
          drawMorphedMask(maskContext, SHAPE_RESOLUTION, fromField, toField, amount);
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
          fields.set(id, createShapeDistanceField(id, SHAPE_RESOLUTION));
        }
        paintSource("shield", "shield", 0);

        const track = (shape: GlassShape) => {
          createdShapes.add(shape);
          return shape;
        };
        const createMorphShape = (
          from: GlassShapeId,
          to: GlassShapeId,
          amount: number,
        ) => {
          const fromField = fields.get(from);
          const toField = fields.get(to);
          if (!fromField || !toField) {
            throw new Error("A glass shape distance field is missing.");
          }
          return createMaskShape({
            resolution: SHAPE_RESOLUTION,
            draw(context, size) {
              drawMorphedMask(context, size, fromField, toField, amount);
            },
          });
        };

        const keyShapes: GlassShape[] = [];
        for (const id of GLASS_SHAPE_ORDER) {
          keyShapes.push(
            track(
              await createMaskShape({
                resolution: SHAPE_RESOLUTION,
                draw(context, size) {
                  drawShapeSilhouette(context, size, id);
                },
              }),
            ),
          );
          if (disposed) return;
        }

        const buildTransition = async (fromIndex: number, toIndex: number) => {
          const frames: GlassShape[] = [];
          const from = GLASS_SHAPE_ORDER[fromIndex];
          const to = GLASS_SHAPE_ORDER[toIndex];
          for (let step = 1; step < MORPH_STEPS; step += 1) {
            frames.push(
              track(
                await createMorphShape(from, to, smooth(step / MORPH_STEPS)),
              ),
            );
            await new Promise<void>((resolve) => {
              window.setTimeout(resolve, 0);
            });
            if (disposed) return frames;
          }
          frames.push(keyShapes[toIndex]);
          return frames;
        };

        const discardIntermediates = (frames: GlassShape[]) => {
          for (const shape of frames.slice(0, -1)) {
            shape.destroy();
            createdShapes.delete(shape);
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

        transitionFrames = await buildTransition(0, 1);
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
          shape: keyShapes[0],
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
            const finished = transitionFrames;
            transitionFrames = [];
            morphStep = 0;
            discardIntermediates(finished);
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
        shapeTimer = window.setTimeout(advanceShape, SHAPE_HOLD);
      } catch (error) {
        console.warn("Glassen hero unavailable; using the canvas fallback:", error);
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
