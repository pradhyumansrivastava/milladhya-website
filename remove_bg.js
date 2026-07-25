const sharp = require("sharp");

async function removeBackground() {
  try {
    const inputPath = "public/logo.jpeg";
    const outputPath = "public/logo.png";

    const { width, height } = await sharp(inputPath).metadata();
    console.log(`Image loaded: ${width}x${height}`);

    const { data, info } = await sharp(inputPath)
      .raw()
      .toBuffer({ resolveWithObject: true });

    // Reference background color sampled from top-left pixel
    const refR = data[0];
    const refG = data[1];
    const refB = data[2];
    console.log(`Sampled reference background color: R=${refR}, G=${refG}, B=${refB}`);

    const visited = new Uint8Array(width * height);
    const queue = [];

    // Helper to queue and mark
    function enqueue(x, y) {
      const idx = y * width + x;
      if (visited[idx] === 0) {
        visited[idx] = 1;
        queue.push((y << 16) | x);
      }
    }

    // Threshold for background color matching
    // Using a slightly higher threshold to catch texture variance
    const threshold = 55;

    function isBackgroundColor(r, g, b) {
      const dist = Math.sqrt(
        Math.pow(r - refR, 2) + Math.pow(g - refG, 2) + Math.pow(b - refB, 2)
      );
      return dist < threshold;
    }

    // Initialize queue with all border pixels matching background color
    for (let x = 0; x < width; x++) {
      // Top border
      const idxTop = 0 * width + x;
      if (isBackgroundColor(data[idxTop*3], data[idxTop*3+1], data[idxTop*3+2])) {
        enqueue(x, 0);
      }
      // Bottom border
      const idxBottom = (height - 1) * width + x;
      if (isBackgroundColor(data[idxBottom*3], data[idxBottom*3+1], data[idxBottom*3+2])) {
        enqueue(x, height - 1);
      }
    }
    for (let y = 0; y < height; y++) {
      // Left border
      const idxLeft = y * width + 0;
      if (isBackgroundColor(data[idxLeft*3], data[idxLeft*3+1], data[idxLeft*3+2])) {
        enqueue(0, y);
      }
      // Right border
      const idxRight = y * width + (width - 1);
      if (isBackgroundColor(data[idxRight*3], data[idxRight*3+1], data[idxRight*3+2])) {
        enqueue(width - 1, y);
      }
    }

    console.log(`Queue initialized with ${queue.length} border pixels. Starting BFS...`);

    // BFS Flood Fill
    let head = 0;
    while (head < queue.length) {
      const val = queue[head++];
      const cy = val >> 16;
      const cx = val & 0xffff;

      // Check 4 neighbors
      const neighbors = [
        [cx - 1, cy],
        [cx + 1, cy],
        [cx, cy - 1],
        [cx, cy + 1]
      ];

      for (const [nx, ny] of neighbors) {
        if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
          const nidx = ny * width + nx;
          if (visited[nidx] === 0) {
            const nr = data[nidx * 3];
            const ng = data[nidx * 3 + 1];
            const nb = data[nidx * 3 + 2];

            if (isBackgroundColor(nr, ng, nb)) {
              enqueue(nx, ny);
            }
          }
        }
      }
    }

    console.log(`BFS complete. Found ${queue.length} background pixels out of ${width * height} total pixels.`);

    // Create target RGBA buffer
    const rgbaBuffer = Buffer.alloc(width * height * 4);
    for (let i = 0; i < width * height; i++) {
      const r = data[i * 3];
      const g = data[i * 3 + 1];
      const b = data[i * 3 + 2];

      rgbaBuffer[i * 4] = r;
      rgbaBuffer[i * 4 + 1] = g;
      rgbaBuffer[i * 4 + 2] = b;

      if (visited[i] === 1) {
        rgbaBuffer[i * 4 + 3] = 0; // Transparent
      } else {
        rgbaBuffer[i * 4 + 3] = 255; // Opaque
      }
    }

    // Save output
    await sharp(rgbaBuffer, {
      raw: {
        width,
        height,
        channels: 4
      }
    })
    .png()
    .toFile(outputPath);

    console.log(`Clean transparent logo saved to ${outputPath} successfully!`);
  } catch (error) {
    console.error("Error processing transparency:", error);
  }
}

removeBackground();
