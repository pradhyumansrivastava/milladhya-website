const sharp = require("sharp");

async function processLogo() {
  try {
    const inputPath = "public/logo.jpeg";
    const outputPath = "public/logo.png";

    const { width, height } = await sharp(inputPath).metadata();
    console.log(`Original dimensions: ${width}x${height}`);

    const { data } = await sharp(inputPath)
      .raw()
      .toBuffer({ resolveWithObject: true });

    // Reference background color (corners)
    const refR = data[0];
    const refG = data[1];
    const refB = data[2];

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

    // Border flood fill threshold (to eat up shadows and texture)
    const borderThreshold = 100;

    function isBackgroundColor(r, g, b, thresh) {
      const dist = Math.sqrt(
        Math.pow(r - refR, 2) + Math.pow(g - refG, 2) + Math.pow(b - refB, 2)
      );
      return dist < thresh;
    }

    // Enqueue all border colors
    for (let x = 0; x < width; x++) {
      const idxT = 0 * width + x;
      if (isBackgroundColor(data[idxT*3], data[idxT*3+1], data[idxT*3+2], borderThreshold)) enqueue(x, 0);
      
      const idxB = (height - 1) * width + x;
      if (isBackgroundColor(data[idxB*3], data[idxB*3+1], data[idxB*3+2], borderThreshold)) enqueue(x, height - 1);
    }
    for (let y = 0; y < height; y++) {
      const idxL = y * width + 0;
      if (isBackgroundColor(data[idxL*3], data[idxL*3+1], data[idxL*3+2], borderThreshold)) enqueue(0, y);
      
      const idxR = y * width + (width - 1);
      if (isBackgroundColor(data[idxR*3], data[idxR*3+1], data[idxR*3+2], borderThreshold)) enqueue(width - 1, y);
    }

    // BFS
    let head = 0;
    while (head < queue.length) {
      const val = queue[head++];
      const cy = val >> 16;
      const cx = val & 0xffff;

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

            if (isBackgroundColor(nr, ng, nb, borderThreshold)) {
              enqueue(nx, ny);
            }
          }
        }
      }
    }

    // Pass 2: Clean up interior holes inside text (letter loops) on the right side
    const textStartBoxX = Math.floor(width * 0.42); // text is on the right
    const interiorThresh = 70;
    for (let y = 0; y < height; y++) {
      for (let x = textStartBoxX; x < width; x++) {
        const idx = y * width + x;
        if (visited[idx] === 0) {
          const r = data[idx * 3];
          const g = data[idx * 3 + 1];
          const b = data[idx * 3 + 2];
          if (isBackgroundColor(r, g, b, interiorThresh)) {
            visited[idx] = 1; // Mark as background
          }
        }
      }
    }

    // Clean up small stray noise elements (e.g. isolated cream specks)
    // If a pixel is opaque but surrounded by transparent pixels, make it transparent
    const mask = new Uint8Array(width * height);
    for (let i = 0; i < width * height; i++) {
      mask[i] = visited[i] === 1 ? 0 : 255;
    }

    // Create the final RGBA buffer
    let rgbaBuffer = Buffer.alloc(width * height * 4);
    for (let i = 0; i < width * height; i++) {
      rgbaBuffer[i * 4] = data[i * 3];
      rgbaBuffer[i * 4 + 1] = data[i * 3 + 1];
      rgbaBuffer[i * 4 + 2] = data[i * 3 + 2];
      rgbaBuffer[i * 4 + 3] = mask[i];
    }

    // Apply anti-aliasing box blur to the alpha channel mask (just edge blending)
    const featherBuffer = Buffer.alloc(width * height * 4);
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = y * width + x;
        featherBuffer[idx * 4] = rgbaBuffer[idx * 4];
        featherBuffer[idx * 4 + 1] = rgbaBuffer[idx * 4 + 1];
        featherBuffer[idx * 4 + 2] = rgbaBuffer[idx * 4 + 2];

        // 3x3 box filter on alpha
        let alphaSum = 0;
        let count = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
              alphaSum += rgbaBuffer[(ny * width + nx) * 4 + 3];
              count++;
            }
          }
        }
        featherBuffer[idx * 4 + 3] = Math.round(alphaSum / count);
      }
    }

    // Find the bounding box of non-transparent content
    let minX = width;
    let maxX = 0;
    let minY = height;
    let maxY = 0;

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const idx = y * width + x;
        const alpha = featherBuffer[idx * 4 + 3];
        if (alpha > 5) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }

    // Add 5px padding to prevent edge clipping
    minX = Math.max(0, minX - 5);
    maxX = Math.min(width - 1, maxX + 5);
    minY = Math.max(0, minY - 5);
    maxY = Math.min(height - 1, maxY + 5);

    const cropWidth = maxX - minX + 1;
    const cropHeight = maxY - minY + 1;
    console.log(`Content bounding box detected: X=${minX}..${maxX}, Y=${minY}..${maxY}`);
    console.log(`Cropped dimensions: ${cropWidth}x${cropHeight} (Aspect Ratio: ${(cropWidth / cropHeight).toFixed(3)})`);

    // Extract the cropped region
    const croppedBuffer = Buffer.alloc(cropWidth * cropHeight * 4);
    for (let cy = 0; cy < cropHeight; cy++) {
      for (let cx = 0; cx < cropWidth; cx++) {
        const srcIdx = ((minY + cy) * width + (minX + cx)) * 4;
        const destIdx = (cy * cropWidth + cx) * 4;
        croppedBuffer[destIdx] = featherBuffer[srcIdx];
        croppedBuffer[destIdx + 1] = featherBuffer[srcIdx + 1];
        croppedBuffer[destIdx + 2] = featherBuffer[srcIdx + 2];
        croppedBuffer[destIdx + 3] = featherBuffer[srcIdx + 3];
      }
    }

    // Save outputs
    await sharp(croppedBuffer, {
      raw: {
        width: cropWidth,
        height: cropHeight,
        channels: 4
      }
    })
    .png()
    .toFile(outputPath);

    console.log(`Cropped transparent logo saved to ${outputPath} successfully!`);
  } catch (error) {
    console.error("Fatal error during processing:", error);
  }
}

processLogo();
