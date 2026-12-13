export type GlassShapeId = "shield" | "daggers" | "wings" | "lock" | "word";

export const GLASS_SHAPE_ORDER: GlassShapeId[] = [
  "shield",
  "daggers",
  "wings",
  "lock",
  "word",
];

export interface ShapeDistanceField {
  size: number;
  distances: Float32Array;
}

const SHAPE_VIEWBOX = 100;
const WORDMARK = "CR1MS0N";
const WORDMARK_WIDTH = 58;

interface ShapePaths {
  shield: Path2D;
  dagger: Path2D;
  wingLeft: Path2D;
  wingRight: Path2D;
  wingCore: Path2D;
  lockShackle: Path2D;
  lockBody: Path2D;
}

let cachedPaths: ShapePaths | null = null;

function lockBodyPath() {
  const path = new Path2D();
  const x = 23;
  const y = 42;
  const width = 54;
  const height = 43;
  const cut = 8;
  path.moveTo(x + cut, y);
  path.lineTo(x + width - cut, y);
  path.lineTo(x + width, y + cut);
  path.lineTo(x + width, y + height - cut);
  path.lineTo(x + width - cut, y + height);
  path.lineTo(x + cut, y + height);
  path.lineTo(x, y + height - cut);
  path.lineTo(x, y + cut);
  path.closePath();
  return path;
}

function shapePaths() {
  if (cachedPaths) return cachedPaths;
  cachedPaths = {
    shield: new Path2D(
      "M50 5.5 L82 14 L78 42 C76 62 66 78 50 91.5 C34 78 24 62 22 42 L18 14 Z",
    ),
    dagger: new Path2D(
      "M0 -42 L4.8 -13 L2.2 3 L-2.2 3 L-4.8 -13 Z " +
        "M-8 3.5 H8 V6.5 H-8 Z " +
        "M-2.4 6.5 H2.4 V23 H-2.4 Z " +
        "M0 23 L3.2 27 L0 31 L-3.2 27 Z",
    ),
    wingLeft: new Path2D(
      "M43 31 L4 7 L13 30 L41 43 L43 31 Z " +
        "M40 46 L15 36 L24 53 L41 56 L40 46 Z " +
        "M42 59 L27 56 L36 69 L46 63 L42 59 Z",
    ),
    wingRight: new Path2D(
      "M53 31 L92 7 L83 30 L55 43 L53 31 Z " +
        "M56 46 L81 36 L72 53 L55 56 L56 46 Z " +
        "M54 59 L69 56 L60 69 L50 63 L54 59 Z",
    ),
    wingCore: new Path2D("M48 25 L56 47 L48 68 L40 47 Z"),
    lockShackle: new Path2D(
      "M32 46 L32 31 L39 21 L50 15.5 L61 21 L68 31 L68 46",
    ),
    lockBody: lockBodyPath(),
  };
  return cachedPaths;
}

function normalized(
  context: CanvasRenderingContext2D,
  size: number,
  draw: () => void,
) {
  context.save();
  context.scale(size / SHAPE_VIEWBOX, size / SHAPE_VIEWBOX);
  draw();
  context.restore();
}

function drawDaggersSilhouette(context: CanvasRenderingContext2D) {
  const paths = shapePaths();
  for (const rotation of [-Math.PI / 4, Math.PI / 4]) {
    context.save();
    context.translate(50, 50);
    context.rotate(rotation);
    context.scale(1, 1);
    context.fill(paths.dagger);
    context.restore();
  }
}

function drawWingsSilhouette(context: CanvasRenderingContext2D) {
  const paths = shapePaths();
  context.save();
  context.translate(50, 50);
  context.scale(0.68, 0.68);
  context.translate(-48, -36);
  context.fill(paths.wingLeft);
  context.fill(paths.wingRight);
  context.fill(paths.wingCore);
  context.restore();
}

function drawLockSilhouette(context: CanvasRenderingContext2D) {
  const paths = shapePaths();
  context.save();
  context.translate(50, 50);
  context.scale(0.92, 0.92);
  context.translate(-50, -50);
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = "#fff";
  context.lineWidth = 7.5;
  context.stroke(paths.lockShackle);
  context.fill(paths.lockBody);
  context.restore();
}

function drawWordSilhouette(context: CanvasRenderingContext2D) {
  context.save();
  context.fillStyle = "#fff";
  context.font = '700 26px "Azrael Display", Impact, sans-serif';
  context.textAlign = "center";
  context.textBaseline = "middle";
  const width = context.measureText(WORDMARK).width;
  const fit = Math.min(1, WORDMARK_WIDTH / Math.max(width, 1));
  context.translate(50, 52);
  context.scale(fit, 1.18);
  context.lineJoin = "round";
  context.lineWidth = 0.55;
  context.strokeText(WORDMARK, 0, 0);
  context.fillText(WORDMARK, 0, 0);
  context.restore();
}

export function drawShapeSilhouette(
  context: CanvasRenderingContext2D,
  size: number,
  id: GlassShapeId,
) {
  normalized(context, size, () => {
    context.fillStyle = "#fff";
    context.strokeStyle = "#fff";
    if (id === "shield") {
      context.save();
      context.translate(50, 50);
      context.scale(0.88, 0.88);
      context.translate(-50, -50);
      context.fill(shapePaths().shield);
      context.restore();
    } else if (id === "daggers") drawDaggersSilhouette(context);
    else if (id === "wings") drawWingsSilhouette(context);
    else if (id === "lock") drawLockSilhouette(context);
    else drawWordSilhouette(context);
  });
}

function edt1d(input: Float64Array, output: Float64Array, length: number) {
  const locations = new Int32Array(length);
  const boundaries = new Float64Array(length + 1);
  let count = 0;
  locations[0] = 0;
  boundaries[0] = Number.NEGATIVE_INFINITY;
  boundaries[1] = Number.POSITIVE_INFINITY;

  for (let index = 1; index < length; index += 1) {
    let intersection = 0;
    while (true) {
      const location = locations[count];
      intersection =
        (input[index] + index * index - input[location] - location * location) /
        (2 * index - 2 * location);
      if (intersection > boundaries[count]) break;
      count -= 1;
    }
    count += 1;
    locations[count] = index;
    boundaries[count] = intersection;
    boundaries[count + 1] = Number.POSITIVE_INFINITY;
  }

  count = 0;
  for (let index = 0; index < length; index += 1) {
    while (boundaries[count + 1] < index) count += 1;
    const location = locations[count];
    output[index] = (index - location) * (index - location) + input[location];
  }
}

function distanceToFeature(features: Uint8Array, size: number) {
  const infinity = 1e12;
  const firstPass = new Float64Array(size * size);
  const distances = new Float64Array(size * size);
  const input = new Float64Array(size);
  const output = new Float64Array(size);

  for (let x = 0; x < size; x += 1) {
    for (let y = 0; y < size; y += 1) {
      input[y] = features[y * size + x] ? 0 : infinity;
    }
    edt1d(input, output, size);
    for (let y = 0; y < size; y += 1) {
      firstPass[y * size + x] = output[y];
    }
  }

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) input[x] = firstPass[y * size + x];
    edt1d(input, output, size);
    for (let x = 0; x < size; x += 1) distances[y * size + x] = output[x];
  }

  return distances;
}

export function createShapeDistanceField(
  id: GlassShapeId,
  resolution: number,
): ShapeDistanceField {
  const canvas = document.createElement("canvas");
  canvas.width = resolution;
  canvas.height = resolution;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas 2D is unavailable for glass shape creation.");
  drawShapeSilhouette(context, resolution, id);
  const rgba = context.getImageData(0, 0, resolution, resolution).data;
  const inside = new Uint8Array(resolution * resolution);
  const outside = new Uint8Array(resolution * resolution);
  for (let index = 0; index < inside.length; index += 1) {
    const filled = rgba[index * 4 + 3] > 127 ? 1 : 0;
    inside[index] = filled;
    outside[index] = filled ? 0 : 1;
  }

  const toInside = distanceToFeature(inside, resolution);
  const toOutside = distanceToFeature(outside, resolution);
  const distances = new Float32Array(resolution * resolution);
  for (let index = 0; index < distances.length; index += 1) {
    distances[index] = Math.sqrt(toInside[index]) - Math.sqrt(toOutside[index]);
  }
  return { size: resolution, distances };
}

export function drawMorphedMask(
  context: CanvasRenderingContext2D,
  size: number,
  from: ShapeDistanceField,
  to: ShapeDistanceField,
  amount: number,
) {
  const resolution = from.size;
  if (resolution !== to.size || size !== resolution) {
    throw new Error("Morphed glass masks must use one shared resolution.");
  }
  const image = context.createImageData(size, size);
  const pixels = image.data;
  const feather = Math.max(1.35, resolution * 0.007);
  for (let index = 0; index < from.distances.length; index += 1) {
    const distance =
      from.distances[index] * (1 - amount) + to.distances[index] * amount;
    const coverage = Math.max(0, Math.min(1, 0.5 - distance / feather));
    pixels[index * 4] = 255;
    pixels[index * 4 + 1] = 255;
    pixels[index * 4 + 2] = 255;
    pixels[index * 4 + 3] = Math.round(coverage * 255);
  }
  context.putImageData(image, 0, 0);
}

function hash(index: number, salt: number) {
  const value = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function paintBackdrop(
  context: CanvasRenderingContext2D,
  size: number,
  opaque = true,
) {
  const center = size / 2;
  if (opaque) {
    const base = context.createRadialGradient(
      center * 0.9,
      center * 0.82,
      size * 0.04,
      center,
      center,
      size * 0.72,
    );
    base.addColorStop(0, "rgba(112, 19, 39, 0.96)");
    base.addColorStop(0.42, "rgba(33, 17, 53, 0.97)");
    base.addColorStop(1, "rgba(5, 5, 8, 0.98)");
    context.fillStyle = base;
    context.fillRect(0, 0, size, size);
  }

  context.save();
  context.lineWidth = 1;
  for (let index = 0; index <= 12; index += 1) {
    const position = (index / 12) * size;
    context.strokeStyle =
      index % 3 === 0 ? "rgba(139,111,239,0.12)" : "rgba(200,208,220,0.055)";
    context.beginPath();
    context.moveTo(position, 0);
    context.lineTo(position - size * 0.18, size);
    context.stroke();
  }
  for (let index = 0; index < 42; index += 1) {
    const x = hash(index, 3) * size;
    const y = hash(index, 11) * size;
    const length = size * (0.018 + hash(index, 17) * 0.045);
    context.strokeStyle =
      index % 4 === 0 ? "rgba(240,53,83,0.22)" : "rgba(200,208,220,0.11)";
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x + length, y - length * 0.35);
    context.stroke();
  }

  context.strokeStyle = "rgba(200,208,220,0.18)";
  context.lineWidth = 1.2;
  context.beginPath();
  context.moveTo(center, size * 0.08);
  context.lineTo(size * 0.92, center);
  context.lineTo(center, size * 0.92);
  context.lineTo(size * 0.08, center);
  context.closePath();
  context.stroke();

  context.strokeStyle = "rgba(240,53,83,0.18)";
  context.beginPath();
  context.moveTo(center, size * 0.16);
  context.lineTo(size * 0.84, center);
  context.lineTo(center, size * 0.84);
  context.lineTo(size * 0.16, center);
  context.closePath();
  context.stroke();
  context.restore();
}

function paintShieldArt(context: CanvasRenderingContext2D) {
  const paths = shapePaths();
  const body = context.createLinearGradient(20, 7, 78, 92);
  body.addColorStop(0, "rgba(240,53,83,0.9)");
  body.addColorStop(0.38, "rgba(111,24,67,0.94)");
  body.addColorStop(0.72, "rgba(35,20,55,0.96)");
  body.addColorStop(1, "rgba(8,8,14,0.98)");
  context.fillStyle = body;
  context.fill(paths.shield);

  context.save();
  context.clip(paths.shield);
  const sideShade = context.createLinearGradient(18, 12, 82, 84);
  sideShade.addColorStop(0, "rgba(255,120,145,0.2)");
  sideShade.addColorStop(0.48, "rgba(139,111,239,0.08)");
  sideShade.addColorStop(1, "rgba(0,0,0,0.34)");
  context.fillStyle = sideShade;
  context.fillRect(16, 5, 68, 88);

  context.fillStyle = "rgba(237,236,232,0.075)";
  context.beginPath();
  context.moveTo(24, 14);
  context.lineTo(39, 9);
  context.lineTo(31, 75);
  context.lineTo(22, 48);
  context.closePath();
  context.fill();

  const ridge = context.createLinearGradient(50, 12, 50, 87);
  ridge.addColorStop(0, "rgba(237,236,232,0.28)");
  ridge.addColorStop(0.48, "rgba(139,111,239,0.14)");
  ridge.addColorStop(1, "rgba(240,53,83,0.08)");
  context.lineWidth = 0.48;
  context.strokeStyle = ridge;
  context.beginPath();
  context.moveTo(50, 13);
  context.lineTo(50, 85);
  context.stroke();
  context.restore();

  context.save();
  context.translate(50, 50);
  context.scale(0.78, 0.78);
  context.translate(-50, -50);
  context.lineWidth = 1.05;
  context.strokeStyle = "rgba(139,111,239,0.62)";
  context.stroke(paths.shield);
  context.restore();

  context.lineWidth = 0.95;
  context.strokeStyle = "rgba(226,230,234,0.86)";
  context.stroke(paths.shield);
}

function paintDaggersArt(context: CanvasRenderingContext2D) {
  const paths = shapePaths();
  for (const [rotation, crimsonFirst] of [
    [-Math.PI / 4, true],
    [Math.PI / 4, false],
  ] as const) {
    context.save();
    context.translate(50, 50);
    context.rotate(rotation);
    context.scale(1, 1);
    const metal = context.createLinearGradient(0, -42, 0, 36);
    metal.addColorStop(0, "rgba(226,230,234,0.96)");
    metal.addColorStop(0.5, crimsonFirst ? "rgba(240,53,83,0.88)" : "rgba(139,111,239,0.84)");
    metal.addColorStop(1, "rgba(18,15,24,0.95)");
    context.fillStyle = metal;
    context.fill(paths.dagger);
    context.lineWidth = 1;
    context.strokeStyle = "rgba(226,230,234,0.78)";
    context.stroke(paths.dagger);
    context.lineWidth = 0.75;
    context.strokeStyle = crimsonFirst ? "rgba(255,107,128,0.85)" : "rgba(155,127,245,0.8)";
    context.beginPath();
    context.moveTo(0, -38);
    context.lineTo(0, 1);
    context.stroke();
    context.restore();
  }
}

function paintWingsArt(context: CanvasRenderingContext2D) {
  const paths = shapePaths();
  context.save();
  context.translate(50, 50);
  context.scale(0.68, 0.68);
  context.translate(-48, -36);
  const feathers = context.createLinearGradient(4, 7, 92, 69);
  feathers.addColorStop(0, "rgba(226,230,234,0.92)");
  feathers.addColorStop(0.5, "rgba(139,111,239,0.86)");
  feathers.addColorStop(1, "rgba(226,230,234,0.9)");
  context.fillStyle = feathers;
  context.fill(paths.wingLeft);
  context.fill(paths.wingRight);
  context.lineWidth = 0.9;
  context.strokeStyle = "rgba(9,9,11,0.72)";
  context.stroke(paths.wingLeft);
  context.stroke(paths.wingRight);
  context.fillStyle = "rgba(240,53,83,0.98)";
  context.fill(paths.wingCore);
  context.strokeStyle = "rgba(226,230,234,0.7)";
  context.stroke(paths.wingCore);
  context.restore();
}

function paintLockArt(context: CanvasRenderingContext2D) {
  const paths = shapePaths();
  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";

  const shackleMetal = context.createLinearGradient(32, 15, 68, 46);
  shackleMetal.addColorStop(0, "rgba(226,230,234,0.68)");
  shackleMetal.addColorStop(0.42, "rgba(139,111,239,0.86)");
  shackleMetal.addColorStop(1, "rgba(112,19,39,0.94)");
  context.lineWidth = 7.5;
  context.strokeStyle = "rgba(22,16,34,0.94)";
  context.stroke(paths.lockShackle);
  context.lineWidth = 4.2;
  context.strokeStyle = shackleMetal;
  context.stroke(paths.lockShackle);
  context.lineWidth = 0.75;
  context.strokeStyle = "rgba(237,236,232,0.32)";
  context.stroke(paths.lockShackle);

  const body = context.createLinearGradient(24, 42, 76, 85);
  body.addColorStop(0, "rgba(83,53,129,0.72)");
  body.addColorStop(0.34, "rgba(31,21,50,0.98)");
  body.addColorStop(0.7, "rgba(91,19,44,0.96)");
  body.addColorStop(1, "rgba(7,7,12,0.99)");
  context.fillStyle = body;
  context.fill(paths.lockBody);

  context.save();
  context.clip(paths.lockBody);
  const plateShade = context.createLinearGradient(23, 43, 77, 85);
  plateShade.addColorStop(0, "rgba(237,236,232,0.12)");
  plateShade.addColorStop(0.42, "rgba(139,111,239,0.05)");
  plateShade.addColorStop(1, "rgba(0,0,0,0.42)");
  context.fillStyle = plateShade;
  context.fillRect(22, 41, 56, 45);

  context.fillStyle = "rgba(237,236,232,0.07)";
  context.beginPath();
  context.moveTo(28, 43);
  context.lineTo(43, 42);
  context.lineTo(33, 84);
  context.lineTo(24, 73);
  context.closePath();
  context.fill();

  context.strokeStyle = "rgba(155,127,245,0.3)";
  context.lineWidth = 0.65;
  for (const [x1, y1, x2, y2, x3, y3] of [
    [30, 55, 39, 55, 43, 59],
    [70, 55, 61, 55, 57, 59],
    [30, 74, 39, 74, 42, 71],
    [70, 74, 61, 74, 58, 71],
  ]) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.lineTo(x3, y3);
    context.stroke();
  }
  context.restore();

  context.save();
  context.translate(50, 63.5);
  context.scale(0.88, 0.88);
  context.translate(-50, -63.5);
  context.lineWidth = 0.95;
  context.strokeStyle = "rgba(139,111,239,0.58)";
  context.stroke(paths.lockBody);
  context.restore();

  context.lineWidth = 0.72;
  context.strokeStyle = "rgba(226,230,234,0.34)";
  context.beginPath();
  for (let point = 0; point < 6; point += 1) {
    const angle = -Math.PI / 2 + point * Math.PI / 3;
    const x = 50 + Math.cos(angle) * 10.5;
    const y = 63 + Math.sin(angle) * 10.5;
    if (point === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.closePath();
  context.stroke();

  const keyGlow = context.createRadialGradient(50, 61, 1, 50, 61, 9);
  keyGlow.addColorStop(0, "rgba(240,53,83,0.66)");
  keyGlow.addColorStop(0.55, "rgba(139,111,239,0.2)");
  keyGlow.addColorStop(1, "rgba(139,111,239,0)");
  context.fillStyle = keyGlow;
  context.beginPath();
  context.arc(50, 61, 9, 0, Math.PI * 2);
  context.fill();

  const keyMetal = context.createLinearGradient(47, 56, 53, 73);
  keyMetal.addColorStop(0, "rgba(255,91,115,0.98)");
  keyMetal.addColorStop(1, "rgba(151,31,62,0.98)");
  context.fillStyle = keyMetal;
  context.beginPath();
  context.arc(50, 60, 3.8, 0, Math.PI * 2);
  context.fill();
  context.beginPath();
  context.moveTo(48.4, 62);
  context.lineTo(51.6, 62);
  context.lineTo(52.4, 72.5);
  context.lineTo(47.6, 72.5);
  context.closePath();
  context.fill();

  context.lineWidth = 0.9;
  context.strokeStyle = "rgba(226,230,234,0.82)";
  context.stroke(paths.lockBody);
  context.restore();
}

function paintWordArt(context: CanvasRenderingContext2D) {
  context.save();
  context.font = '700 26px "Azrael Display", Impact, sans-serif';
  context.textAlign = "center";
  context.textBaseline = "middle";
  const width = context.measureText(WORDMARK).width;
  const fit = Math.min(1, WORDMARK_WIDTH / Math.max(width, 1));
  context.translate(50, 52);
  context.scale(fit, 1.18);

  context.fillStyle = "rgba(8,7,14,0.72)";
  context.fillText(WORDMARK, 0.9, 1);
  context.fillStyle = "rgba(139,111,239,0.34)";
  context.fillText(WORDMARK, -0.75, -0.65);

  const lettering = context.createLinearGradient(-width / 2, 0, width / 2, 0);
  lettering.addColorStop(0, "rgba(240,53,83,0.98)");
  lettering.addColorStop(0.36, "rgba(151,31,62,0.98)");
  lettering.addColorStop(0.68, "rgba(91,42,129,0.98)");
  lettering.addColorStop(1, "rgba(139,111,239,0.96)");
  context.lineJoin = "round";
  context.lineWidth = 0.68;
  context.strokeStyle = "rgba(8,7,14,0.9)";
  context.strokeText(WORDMARK, 0, 0);
  context.fillStyle = lettering;
  context.fillText(WORDMARK, 0, 0);

  const sheen = context.createLinearGradient(0, -13, 0, 6);
  sheen.addColorStop(0, "rgba(237,236,232,0.24)");
  sheen.addColorStop(0.45, "rgba(237,236,232,0.055)");
  sheen.addColorStop(1, "rgba(237,236,232,0)");
  context.fillStyle = sheen;
  context.fillText(WORDMARK, 0, 0);
  context.restore();
}

function paintShapeArt(
  context: CanvasRenderingContext2D,
  size: number,
  id: GlassShapeId,
) {
  normalized(context, size, () => {
    context.lineJoin = "round";
    if (id === "shield") {
      context.save();
      context.translate(50, 50);
      context.scale(0.88, 0.88);
      context.translate(-50, -50);
      paintShieldArt(context);
      context.restore();
    } else if (id === "daggers") paintDaggersArt(context);
    else if (id === "wings") paintWingsArt(context);
    else if (id === "lock") {
      context.save();
      context.translate(50, 50);
      context.scale(0.92, 0.92);
      context.translate(-50, -50);
      paintLockArt(context);
      context.restore();
    } else paintWordArt(context);
  });
}

const paintedLayerCache = new Map<string, HTMLCanvasElement>();

function paintedLayer(
  key: string,
  size: number,
  paint: (context: CanvasRenderingContext2D) => void,
) {
  const cacheKey = `${size}:${key}`;
  const cached = paintedLayerCache.get(cacheKey);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is unavailable for glass artwork.");
  paint(context);
  paintedLayerCache.set(cacheKey, canvas);
  return canvas;
}

function backdropLayer(size: number) {
  return paintedLayer("backdrop", size, (context) => paintBackdrop(context, size));
}

function shapeArtLayer(size: number, id: GlassShapeId) {
  return paintedLayer(`shape:${id}`, size, (context) => {
    paintShapeArt(context, size, id);
  });
}

export function paintSequenceSource(
  context: CanvasRenderingContext2D,
  size: number,
  from: GlassShapeId,
  to: GlassShapeId,
  amount: number,
) {
  context.save();
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, size, size);
  context.drawImage(backdropLayer(size), 0, 0);
  if (amount <= 0 || from === to) {
    context.drawImage(shapeArtLayer(size, from), 0, 0);
  } else if (amount >= 1) {
    context.drawImage(shapeArtLayer(size, to), 0, 0);
  } else {
    context.save();
    context.globalAlpha = 1 - amount;
    context.drawImage(shapeArtLayer(size, from), 0, 0);
    context.restore();
    context.save();
    context.globalAlpha = amount;
    context.drawImage(shapeArtLayer(size, to), 0, 0);
    context.restore();
  }

  context.restore();
}

function paintScaledArt(
  context: CanvasRenderingContext2D,
  size: number,
  id: GlassShapeId,
  scale: number,
  yOffset: number,
) {
  context.save();
  context.translate(size / 2, size / 2 + yOffset * size);
  context.scale(scale, scale);
  context.translate(-size / 2, -size / 2);
  paintShapeArt(context, size, id);
  context.restore();
}

export function paintStaticFallback(context: CanvasRenderingContext2D, size: number) {
  context.save();
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, size, size);
  paintBackdrop(context, size, false);
  paintScaledArt(context, size, "shield", 0.92, -0.02);
  paintScaledArt(context, size, "word", 0.48, 0.1);
  context.restore();
}
