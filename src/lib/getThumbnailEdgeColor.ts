/** Returns a uniform edge color for a square thumbnail frame, or null when no color can be inferred. */
export function getThumbnailEdgeColor(image: HTMLImageElement): string | null {
  const { naturalWidth, naturalHeight } = image;
  if (!naturalWidth || !naturalHeight || naturalWidth === naturalHeight) return null;

  const canvas = document.createElement('canvas');
  const sampleSize = 16;
  canvas.width = sampleSize;
  canvas.height = sampleSize;
  const context = canvas.getContext('2d');
  if (!context) return null;

  try {
    context.drawImage(image, 0, 0, sampleSize, sampleSize);
    const pixels = context.getImageData(0, 0, sampleSize, sampleSize).data;
    const verticalEdges = naturalWidth < naturalHeight;
    const colorTotal = [0, 0, 0];
    const offsets = [2, 6, 10, 14];
    const edges = [0, sampleSize - 1];
    const firstSample = verticalEdges ? offsets[0] * sampleSize * 4 : offsets[0] * 4;

    for (const edge of edges) {
      for (const offset of offsets) {
        const pixel = (verticalEdges ? offset * sampleSize + edge : edge * sampleSize + offset) * 4;
        if (pixels[pixel + 3] < 250) return null;

        for (let channel = 0; channel < colorTotal.length; channel++) {
          const value = pixels[pixel + channel];
          if (Math.abs(value - pixels[firstSample + channel]) > 12) return null;
          colorTotal[channel] += value;
        }
      }
    }

    const color = colorTotal.map((total) => Math.round(total / (offsets.length * edges.length)));
    return `rgb(${color.join(', ')})`;
  } catch {
    // The image can still render when the browser blocks Canvas readback.
    return null;
  }
}
