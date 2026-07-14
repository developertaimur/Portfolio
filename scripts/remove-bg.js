/**
 * Make client-logo backgrounds transparent.
 * Flood-fills from the image borders, clearing pixels whose color is close to
 * the sampled background color. Only the connected outer background is removed,
 * so interior logo pixels are preserved.
 */
const Jimp = require("jimp");
const path = require("path");

const DIR = path.join(__dirname, "..", "assets", "images", "clients");
const FILES = [
  "marina-bay-roofing.png",
  "blt-liveworkplay.png",
  "dance-fever-academy.png",
  "groov.png",
  "idg.png",
  "quasar-realty-group.png",
];

const THRESHOLD = 42; // color distance tolerance

function dist(r1, g1, b1, r2, g2, b2) {
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

async function process(file) {
  const img = await Jimp.read(path.join(DIR, file));
  const { width, height, data } = img.bitmap;

  // Sample background from the four corners (avg of the most common corner)
  const corners = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
  ].map(([x, y]) => {
    const idx = (y * width + x) * 4;
    return [data[idx], data[idx + 1], data[idx + 2], data[idx + 3]];
  });

  // Use the corner with the highest alpha as the background reference
  const bg = corners.reduce((a, c) => (c[3] >= a[3] ? c : a));
  const [br, bg_, bb, ba] = bg;

  // If corners are already transparent, skip
  if (ba < 10) {
    console.log(`${file}: already transparent, skipped`);
    return;
  }

  const visited = new Uint8Array(width * height);
  const stack = [];

  const pushIf = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const p = y * width + x;
    if (visited[p]) return;
    visited[p] = 1;
    const idx = p * 4;
    if (data[idx + 3] === 0) {
      stack.push(x, y);
      return;
    }
    if (dist(data[idx], data[idx + 1], data[idx + 2], br, bg_, bb) <= THRESHOLD) {
      data[idx + 3] = 0; // clear alpha
      stack.push(x, y);
    }
  };

  // Seed from every border pixel
  for (let x = 0; x < width; x++) {
    pushIf(x, 0);
    pushIf(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    pushIf(0, y);
    pushIf(width - 1, y);
  }

  while (stack.length) {
    const y = stack.pop();
    const x = stack.pop();
    pushIf(x + 1, y);
    pushIf(x - 1, y);
    pushIf(x, y + 1);
    pushIf(x, y - 1);
  }

  await img.writeAsync(path.join(DIR, file));
  console.log(`${file}: background cleared (bg=${br},${bg_},${bb})`);
}

(async () => {
  for (const f of FILES) {
    try {
      await process(f);
    } catch (e) {
      console.error(`${f}: ERROR ${e.message}`);
    }
  }
})();
