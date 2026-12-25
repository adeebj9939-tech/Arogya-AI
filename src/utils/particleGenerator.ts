/**
 * High-Precision 3D Particle Target Coordinate Generator
 * Exclusively sculpts "AROGYA AI KIOSK" in volumetric 3D space.
 */

export interface ParticlePoint {
  // Initial vortex coordinates (deep space start)
  x0: number;
  y0: number;
  z0: number;
  // Target typography coordinates (settled 3D text)
  x1: number;
  y1: number;
  z1: number;
  // Current dynamic coordinates
  x: number;
  y: number;
  z: number;
  // Color components (0..1)
  r: number;
  g: number;
  b: number;
  // Properties
  size: number;
  alpha: number;
  speedFactor: number;
  phaseOffset: number;
  isAccent: boolean;
  isCore: boolean;
}

export function generateTypographyPoints(
  totalCount = 18000,
  themeColors = {
    primary: [0.0, 0.96, 0.83], // #00F5D4 Cyan
    secondary: [0.06, 0.72, 0.51], // #10B981 Emerald
    accent: [1.0, 1.0, 1.0], // Pure Diamond White Highlight
  }
): ParticlePoint[] {
  const canvas = document.createElement('canvas');
  const width = 1800;
  const height = 900;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  if (!ctx) return [];

  // Deep background
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // 1. "AROGYA" - Top Primary Wordmark (Grand, bold, wide geometric stance)
  ctx.font = '900 175px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Outfit", "Arial Black", sans-serif';
  ctx.letterSpacing = '10px';
  ctx.fillText('AROGYA', width / 2, height / 2 - 105);

  // 2. "AI KIOSK" - Bottom Line (Futuristic, high-tech spaced)
  ctx.font = '800 130px system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Space Grotesk", "Arial Black", sans-serif';
  ctx.letterSpacing = '16px';
  ctx.fillText('AI KIOSK', width / 2, height / 2 + 95);

  // 3. Subtle Cybernetic Accent Flairs (Left & Right flanking dots & subtle micro-brackets)
  ctx.fillRect(width / 2 - 420, height / 2 + 90, 14, 14);
  ctx.fillRect(width / 2 + 406, height / 2 + 90, 14, 14);

  // Read pixel buffer
  const imgData = ctx.getImageData(0, 0, width, height);
  const pixels = imgData.data;

  // Collect candidate target coordinates
  const candidateTargets: { x: number; y: number; brightness: number }[] = [];

  const step = 2; // Ultra-fine sampling for high-resolution 3D definition
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const index = (y * width + x) * 4;
      const r = pixels[index];
      const g = pixels[index + 1];
      const b = pixels[index + 2];
      const brightness = (r + g + b) / 3;

      if (brightness > 45) {
        candidateTargets.push({
          x: (x - width / 2) * 0.0215, // Scale to 3D world coordinates
          y: -(y - height / 2) * 0.0215,
          brightness: brightness / 255,
        });
      }
    }
  }

  // Shuffle targets so particles distribute evenly across all letters
  for (let i = candidateTargets.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidateTargets[i], candidateTargets[j]] = [candidateTargets[j], candidateTargets[i]];
  }

  const resultPoints: ParticlePoint[] = [];

  for (let i = 0; i < totalCount; i++) {
    let targetX = 0;
    let targetY = 0;
    let targetZ = 0;
    let isAccent = false;
    let isCore = false;

    if (i < candidateTargets.length) {
      const cand = candidateTargets[i];
      targetX = cand.x + (Math.random() - 0.5) * 0.07;
      targetY = cand.y + (Math.random() - 0.5) * 0.07;

      // 3D Beveled Multi-Layer Depth Extrusion
      const depthTier = i % 9; // 9 distinct depth planes (-4 to +4)
      const normalizedDepth = (depthTier - 4) / 4; // -1 to 1
      targetZ = normalizedDepth * 1.25 + (Math.random() - 0.5) * 0.12;

      // Front face is crisp white/cyan highlight
      if (normalizedDepth > 0.6) {
        isAccent = Math.random() < 0.35;
      }
      if (Math.abs(normalizedDepth) < 0.2) {
        isCore = true;
      }
    } else {
      // Re-sample randomly to fill all letters with dense volume
      if (candidateTargets.length > 0) {
        const randCand = candidateTargets[Math.floor(Math.random() * candidateTargets.length)];
        targetX = randCand.x + (Math.random() - 0.5) * 0.1;
        targetY = randCand.y + (Math.random() - 0.5) * 0.1;
        const depthTier = i % 9;
        const normalizedDepth = (depthTier - 4) / 4;
        targetZ = normalizedDepth * 1.25 + (Math.random() - 0.5) * 0.15;
        isAccent = Math.random() < 0.22;
      } else {
        targetX = (Math.random() - 0.5) * 16;
        targetY = (Math.random() - 0.5) * 7;
        targetZ = (Math.random() - 0.5) * 2;
      }
    }

    // Initial Vortex / Spiral Distribution from deep cosmic distance
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const radius = 26 + Math.random() * 45;
    const initX = radius * Math.sin(phi) * Math.cos(theta);
    const initY = radius * Math.sin(phi) * Math.sin(theta) * 0.65;
    const initZ = radius * Math.cos(phi) + 20;

    // Color gradient assignment
    const colorRatio = Math.random();
    let r = themeColors.primary[0];
    let g = themeColors.primary[1];
    let b = themeColors.primary[2];

    if (isAccent) {
      r = themeColors.accent[0];
      g = themeColors.accent[1];
      b = themeColors.accent[2];
    } else if (colorRatio > 0.4) {
      r = themeColors.secondary[0];
      g = themeColors.secondary[1];
      b = themeColors.secondary[2];
    }

    // Wave-like radial assembly phase offset
    const distFromCenter = Math.sqrt(targetX * targetX + targetY * targetY);
    const phaseOffset = (distFromCenter * 0.055) + Math.random() * 0.22;

    resultPoints.push({
      x0: initX,
      y0: initY,
      z0: initZ,
      x1: targetX,
      y1: targetY,
      z1: targetZ,
      x: initX,
      y: initY,
      z: initZ,
      r,
      g,
      b,
      size: isAccent ? 0.44 + Math.random() * 0.28 : 0.24 + Math.random() * 0.24,
      alpha: 0.8 + Math.random() * 0.2,
      speedFactor: 0.85 + Math.random() * 0.45,
      phaseOffset,
      isAccent,
      isCore,
    });
  }

  return resultPoints;
}
