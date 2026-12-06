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
const WORDMARK = "cr1ms0n";
const WORDMARK_WIDTH = 62;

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
  const radius = 7;
  path.moveTo(x + radius, y);
  path.lineTo(x + width - radius, y);
  path.quadraticCurveTo(x + width, y, x + width, y + radius);
  path.lineTo(x + width, y + height - radius);
  path.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  path.lineTo(x + radius, y + height);
  path.quadraticCurveTo(x, y + height, x, y + height - radius);
  path.lineTo(x, y + radius);
  path.quadraticCurveTo(x, y, x + radius, y);
  path.closePath();
  return path;
}

function shapePaths() {
  if (cachedPaths) return cachedPaths;
  cachedPaths = {
    shield: new Path2D(
      "M50 7 L84 16 V43 C84 66 72 82 50 93 C28 82 16 66 16 43 V16 Z",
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
      "M32 45 V32 C32 21 40 13 50 13 C60 13 68 21 68 32 V45",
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
  context.scale(0.72, 0.72);
  context.translate(-48, -36);
  context.fill(paths.wingLeft);
  context.fill(paths.wingRight);
  context.fill(paths.wingCore);
  context.restore();
}

function drawLockSilhouette(context: CanvasRenderingContext2D) {
  const paths = shapePaths();
  context.save();
  context.lineCap = "round";
  context.lineJoin = "round";
  context.strokeStyle = "#fff";
  context.lineWidth = 9;
  context.stroke(paths.lockShackle);
  context.fill(paths.lockBody);
  context.restore();
}

function drawWordSilhouette(context: CanvasRenderingContext2D) {
  context.save();
  context.fillStyle = "#fff";
  context.font = '700 27px "Azrael Display", Impact, sans-serif';
  context.textAlign = "center";
  context.textBaseline = "middle";
  const width = context.measureText(WORDMARK).width;
  const fit = Math.min(1, WORDMARK_WIDTH / Math.max(width, 1));
  context.translate(50, 52);
  context.scale(fit, 1.22);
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
  const body = context.createLinearGradient(18, 8, 82, 94);
  body.addColorStop(0, "rgba(240,53,83,0.88)");
  body.addColorStop(0.48, "rgba(73,24,76,0.92)");
  body.addColorStop(1, "rgba(12,10,18,0.96)");
  context.fillStyle = body;
  context.fill(paths.shield);
  context.lineWidth = 0.85;
  context.strokeStyle = "rgba(226,230,234,0.82)";
  context.stroke(paths.shield);

  context.save();
  context.translate(50, 50);
  context.scale(0.72, 0.72);
  context.translate(-50, -50);
  context.lineWidth = 1.15;
  context.strokeStyle = "rgba(139,111,239,0.78)";
  context.stroke(paths.shield);
  context.restore();

  context.lineWidth = 0.9;
  context.strokeStyle = "rgba(226,230,234,0.68)";
  context.beginPath();
  context.moveTo(50, 17);
  context.lineTo(50, 82);
  context.moveTo(29, 37);
  context.lineTo(50, 48);
  context.lineTo(71, 37);
  context.stroke();

  context.fillStyle = "rgba(240,53,83,0.95)";
  for (const [x, y] of [
    [50, 17],
    [29, 37],
    [71, 37],
    [50, 82],
  ]) {
    context.beginPath();
    context.arc(x, y, 1.7, 0, Math.PI * 2);
    context.fill();
  }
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
  context.scale(0.72, 0.72);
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
  context.lineWidth = 9;
  context.strokeStyle = "rgba(226,230,234,0.9)";
  context.stroke(paths.lockShackle);
  context.lineWidth = 5.2;
  context.strokeStyle = "rgba(139,111,239,0.82)";
  context.stroke(paths.lockShackle);

  const body = context.createLinearGradient(23, 42, 77, 85);
  body.addColorStop(0, "rgba(36,20,52,0.98)");
  body.addColorStop(0.55, "rgba(112,19,39,0.94)");
  body.addColorStop(1, "rgba(8,7,12,0.98)");
  context.fillStyle = body;
  context.fill(paths.lockBody);
  context.lineWidth = 0.85;
  context.strokeStyle = "rgba(226,230,234,0.8)";
  context.stroke(paths.lockBody);

  context.strokeStyle = "rgba(155,127,245,0.78)";
  context.lineWidth = 1.15;
  for (const [x1, y1, x2, y2] of [
    [29, 54, 40, 54],
    [60, 54, 71, 54],
    [29, 72, 40, 72],
    [60, 72, 71, 72],
    [35, 48, 35, 42],
    [65, 48, 65, 42],
  ]) {
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
    context.beginPath();
    context.arc(x2, y2, 1.4, 0, Math.PI * 2);
    context.stroke();
  }

  context.fillStyle = "rgba(240,53,83,0.98)";
  context.beginPath();
  context.arc(50, 60, 4.2, 0, Math.PI * 2);
  context.fill();
  context.fillRect(48.2, 61, 3.6, 10);
  context.restore();
}

function paintWordArt(context: CanvasRenderingContext2D) {
  context.save();
  context.font = '700 27px "Azrael Display", Impact, sans-serif';
  context.textAlign = "center";
  context.textBaseline = "middle";
  const width = context.measureText(WORDMARK).width;
  const fit = Math.min(1, WORDMARK_WIDTH / Math.max(width, 1));
  context.translate(50, 52);
  context.scale(fit, 1.22);
  context.fillStyle = "rgba(240,53,83,0.78)";
  context.fillText(WORDMARK, 1.1, 1.1);
  context.fillStyle = "rgba(139,111,239,0.66)";
  context.fillText(WORDMARK, -0.9, -0.7);
  context.lineJoin = "round";
  context.lineWidth = 0.55;
  context.strokeStyle = "rgba(237,236,232,0.9)";
  context.strokeText(WORDMARK, 0, 0);
  context.fillStyle = "rgba(237,236,232,0.98)";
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
    else if (id === "lock") paintLockArt(context);
    else paintWordArt(context);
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
  paintBackdrop(context, size);
  if (amount <= 0 || from === to) {
    paintShapeArt(context, size, from);
  } else if (amount >= 1) {
    paintShapeArt(context, size, to);
  } else {
    context.save();
    context.globalAlpha = 1 - amount;
    paintShapeArt(context, size, from);
    context.restore();
    context.save();
    context.globalAlpha = amount;
    paintShapeArt(context, size, to);
    context.restore();
  }

  context.globalAlpha = 0.7;
  context.strokeStyle = "rgba(226,230,234,0.34)";
  context.lineWidth = Math.max(1, size * 0.002);
  context.beginPath();
  context.moveTo(size * 0.18, size * 0.82);
  context.lineTo(size * 0.82, size * 0.18);
  context.stroke();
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
