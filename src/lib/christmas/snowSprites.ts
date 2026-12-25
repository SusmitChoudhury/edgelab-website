/**
 * Shared Pre-Rendered Realistic Snowflake Crystal Sprite Pool
 *
 * Pre-draws 3 distinct 6-armed dendritic crystalline ice patterns plus a soft
 * out-of-focus bokeh crystal onto offscreen 64x64 canvases once per session so
 * 60fps snowfall & brushed-snow sprays never allocate paths or gradients per frame.
 */

let cachedSprites: HTMLCanvasElement[] | null = null;

function drawCrystalBranch(
  ctx: CanvasRenderingContext2D,
  armLen: number,
  branchStyle: 0 | 1 | 2
) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);

    // Primary hexagonal crystal spine
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -armLen);
    ctx.stroke();

    // Inner chevron barb
    const y1 = -armLen * 0.44;
    const b1 = armLen * (branchStyle === 2 ? 0.34 : 0.28);
    ctx.beginPath();
    ctx.moveTo(0, y1);
    ctx.lineTo(-b1 * 0.72, y1 - b1 * 0.65);
    ctx.moveTo(0, y1);
    ctx.lineTo(b1 * 0.72, y1 - b1 * 0.65);
    ctx.stroke();

    // Outer chevron barb
    const y2 = -armLen * 0.74;
    const b2 = armLen * 0.2;
    ctx.beginPath();
    ctx.moveTo(0, y2);
    ctx.lineTo(-b2 * 0.74, y2 - b2 * 0.62);
    ctx.moveTo(0, y2);
    ctx.lineTo(b2 * 0.74, y2 - b2 * 0.62);
    ctx.stroke();

    // Optional crystalline tip diamond/fork on ornate variants
    if (branchStyle === 1) {
      ctx.beginPath();
      ctx.arc(0, -armLen, 1.35, 0, Math.PI * 2);
      ctx.fill();
    } else if (branchStyle === 2) {
      const yHex = -armLen * 0.24;
      ctx.beginPath();
      ctx.moveTo(-armLen * 0.14, yHex);
      ctx.lineTo(armLen * 0.14, yHex);
      ctx.stroke();
    }

    ctx.restore();
  }
}

export function getSnowCrystalSprites(): HTMLCanvasElement[] {
  if (cachedSprites) return cachedSprites;
  if (typeof document === 'undefined') return [];

  const sprites: HTMLCanvasElement[] = [];

  // Variants 0..2: Distinct 6-fold faceted dendritic ice crystals
  ([0, 1, 2] as const).forEach((variant) => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.translate(32, 32);

      // Subtle atmospheric frost halo behind the crystal lattice
      const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 28);
      halo.addColorStop(0, 'rgba(255, 255, 255, 0.36)');
      halo.addColorStop(0.55, 'rgba(218, 240, 255, 0.14)');
      halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
      ctx.lineWidth = variant === 0 ? 2.2 : 1.9;
      drawCrystalBranch(ctx, 21, variant);

      // Center ice prism core
      ctx.beginPath();
      ctx.arc(0, 0, 2.3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 1)';
      ctx.fill();
    }
    sprites.push(c);
  });

  // Variant 3: Soft distant depth-of-field crystal grain
  const blur = document.createElement('canvas');
  blur.width = 32;
  blur.height = 32;
  const bCtx = blur.getContext('2d');
  if (bCtx) {
    const g = bCtx.createRadialGradient(16, 16, 1.5, 16, 16, 14);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    g.addColorStop(0.45, 'rgba(225, 243, 255, 0.62)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    bCtx.fillStyle = g;
    bCtx.fillRect(0, 0, 32, 32);
  }
  sprites.push(blur);

  cachedSprites = sprites;
  return cachedSprites;
}
