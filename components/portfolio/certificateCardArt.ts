export interface CertificateArtInput {
  tag: string;
  name: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills?: string;
  status?: string;
  expires?: string;
  link?: string;
  accent: 'blue' | 'red';
}

export interface CertificateArtPair {
  frontImage: string;
  backImage: string;
}

const CACHE = new Map<string, CertificateArtPair>();
let STRAP_CACHE: string | null = null;

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (lines.length === maxLines - 1) {
        let truncated = current || word;
        while (truncated.length > 3 && ctx.measureText(`${truncated}...`).width > maxWidth) {
          truncated = truncated.slice(0, -1);
        }
        lines.push(`${truncated}...`);
        current = '';
        break;
      }
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

function drawCornerBrackets(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  len: number,
  color: string
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.beginPath();
  // Top-left
  ctx.moveTo(x, y + len);
  ctx.lineTo(x, y);
  ctx.lineTo(x + len, y);
  // Top-right
  ctx.moveTo(x + w - len, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, y + len);
  // Bottom-left
  ctx.moveTo(x, y + h - len);
  ctx.lineTo(x, y + h);
  ctx.lineTo(x + len, y + h);
  // Bottom-right
  ctx.moveTo(x + w - len, y + h);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x + w, y + h - len);
  ctx.stroke();
}

function drawRoundedPill(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke: string
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

function drawGeometricSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  accentHex: string
) {
  ctx.save();
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.arc(cx, cy, 82, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 68, 0, Math.PI * 2);
  ctx.stroke();

  // Inner geometric diamond emblem (purely non-human seal)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 30);
  ctx.lineTo(cx + 24, cy);
  ctx.lineTo(cx, cy + 30);
  ctx.lineTo(cx - 24, cy);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.moveTo(cx, cy - 12);
  ctx.lineTo(cx + 10, cy);
  ctx.lineTo(cx, cy + 12);
  ctx.lineTo(cx - 10, cy);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 22px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('VERIFIED', cx, cy + 114);
  ctx.restore();
}

function drawVerificationMatrix(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  seedText: string,
  accentHex: string
) {
  const cells = 6;
  const cellSize = size / cells;
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(x - 14, y - 14, size + 28, size + 28);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 4;
  ctx.strokeRect(x - 14, y - 14, size + 28, size + 28);

  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const bit = ((hash >>> ((r * cells + c) % 24)) ^ (r * 7 + c * 13)) & 1;
      const isCorner = (r < 2 && c < 2) || (r < 2 && c > cells - 3) || (r > cells - 3 && c < 2);
      if (isCorner || bit) {
        ctx.fillStyle = isCorner ? accentHex : '#0f172a';
        ctx.fillRect(x + c * cellSize + 3, y + r * cellSize + 3, cellSize - 6, cellSize - 6);
      }
    }
  }
}

export function getStrapTextureUrl(): string {
  if (STRAP_CACHE) return STRAP_CACHE;
  if (typeof document === 'undefined') return '';

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  ctx.fillStyle = '#090712';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#1e90ff';
  ctx.fillRect(0, 12, canvas.width, 6);
  ctx.fillStyle = '#ff2020';
  ctx.fillRect(0, canvas.height - 18, canvas.width, 6);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 30px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('VERIFIED CREDENTIALS  //  CERTIFICATES  //  ', 32, canvas.height / 2);

  STRAP_CACHE = canvas.toDataURL('image/png');
  return STRAP_CACHE;
}

export function generateCertificateCardArt(cert: CertificateArtInput): CertificateArtPair {
  const key = `v2|${cert.name}|${cert.issuer}|${cert.date}|${cert.accent}`;
  const cached = CACHE.get(key);
  if (cached) return cached;
  if (typeof document === 'undefined') return { frontImage: '', backImage: '' };

  const W = 1408;
  const H = 1000;
  const isRed = cert.accent === 'red';
  const accentHex = isRed ? '#e11d48' : '#1d4ed8';
  const accentLight = isRed ? '#ffe4e6' : '#dbeafe';

  // --- FRONT FACE (CRISP HIGH-CONTRAST PARCHMENT CERTIFICATE) ---
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = W;
  frontCanvas.height = H;
  const fctx = frontCanvas.getContext('2d');

  if (fctx) {
    // Crisp high-contrast light certificate cardstock for effortless 3D readability
    const bg = fctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#ffffff');
    bg.addColorStop(1, '#eef3fa');
    fctx.fillStyle = bg;
    fctx.fillRect(0, 0, W, H);

    // Subtle geometric blueprint grid
    fctx.strokeStyle = 'rgba(15, 23, 42, 0.04)';
    fctx.lineWidth = 2;
    for (let x = 0; x <= W; x += 56) {
      fctx.beginPath();
      fctx.moveTo(x, 0);
      fctx.lineTo(x, H);
      fctx.stroke();
    }
    for (let y = 0; y <= H; y += 56) {
      fctx.beginPath();
      fctx.moveTo(0, y);
      fctx.lineTo(W, y);
      fctx.stroke();
    }

    // Left vertical ribbon stripe
    fctx.fillStyle = accentHex;
    fctx.fillRect(0, 0, 26, H);

    // Outer & inner editorial borders
    fctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
    fctx.lineWidth = 3;
    fctx.strokeRect(52, 42, W - 94, H - 84);
    drawCornerBrackets(fctx, 52, 42, W - 94, H - 84, 60, accentHex);

    // Top metadata flanking the lanyard slot (y=0..145 center kept clear)
    fctx.font = '800 28px "JetBrains Mono", monospace';
    fctx.fillStyle = '#475569';
    fctx.textAlign = 'left';
    fctx.fillText('CERTIFICATE', 92, 110);

    fctx.textAlign = 'right';
    fctx.fillStyle = accentHex;
    fctx.fillText(cert.date.toUpperCase(), W - 86, 110);

    // Bold category pill
    fctx.font = '800 30px "JetBrains Mono", monospace';
    const tagLabel = cert.tag.toUpperCase();
    const tagWidth = fctx.measureText(tagLabel).width + 56;
    drawRoundedPill(fctx, 92, 186, tagWidth, 62, 10, accentLight, accentHex);
    fctx.fillStyle = accentHex;
    fctx.textAlign = 'left';
    fctx.textBaseline = 'middle';
    fctx.fillText(tagLabel, 120, 217);

    // Large, unmistakable Certificate Title
    fctx.textBaseline = 'top';
    fctx.fillStyle = '#090d1a';
    fctx.font = '900 84px Inter, "Segoe UI", sans-serif';
    let titleLines = wrapLines(fctx, cert.name, W - 200, 3);
    if (titleLines.length >= 3 && cert.name.length > 36) {
      fctx.font = '900 72px Inter, "Segoe UI", sans-serif';
      titleLines = wrapLines(fctx, cert.name, W - 200, 3);
    }

    let titleY = 282;
    const stepY = titleLines.length >= 3 ? 88 : 98;
    for (const line of titleLines) {
      fctx.fillText(line, 92, titleY);
      titleY += stepY;
    }

    // Thick accent divider
    const ruleY = Math.max(titleY + 18, 530);
    fctx.fillStyle = accentHex;
    fctx.fillRect(92, ruleY, 360, 7);

    // Bold Issuer block
    fctx.font = '700 26px "JetBrains Mono", monospace';
    fctx.fillStyle = '#64748b';
    fctx.fillText('ISSUED BY', 92, ruleY + 34);

    fctx.font = '800 50px Inter, "Segoe UI", sans-serif';
    fctx.fillStyle = '#0f172a';
    const issuerLines = wrapLines(fctx, cert.issuer, W - 380, 1);
    fctx.fillText(issuerLines[0] || cert.issuer, 92, ruleY + 74);

    // Bottom Credential ID / Status (large & crisp)
    fctx.textBaseline = 'alphabetic';
    fctx.font = '800 30px "JetBrains Mono", monospace';
    fctx.fillStyle = '#334155';
    const bottomMeta = cert.credentialId
      ? `ID: ${cert.credentialId}`
      : cert.status
        ? `STATUS: ${cert.status}`
        : cert.expires
          ? `EXPIRES: ${cert.expires.toUpperCase()}`
          : 'VERIFIED CREDENTIAL';
    fctx.fillText(bottomMeta, 92, 902);

    // Geometric Security Seal
    drawGeometricSeal(fctx, W - 185, 800, accentHex);
  }

  // --- BACK FACE (HIGH-CONTRAST VERIFICATION LEDGER) ---
  const backCanvas = document.createElement('canvas');
  backCanvas.width = W;
  backCanvas.height = H;
  const bctx = backCanvas.getContext('2d');

  if (bctx) {
    bctx.fillStyle = '#f8fafc';
    bctx.fillRect(0, 0, W, H);

    bctx.fillStyle = accentHex;
    bctx.fillRect(0, 0, 26, H);

    bctx.strokeStyle = 'rgba(15, 23, 42, 0.14)';
    bctx.lineWidth = 3;
    bctx.strokeRect(52, 42, W - 94, H - 84);
    drawCornerBrackets(bctx, 52, 42, W - 94, H - 84, 60, accentHex);

    bctx.font = '800 28px "JetBrains Mono", monospace';
    bctx.fillStyle = accentHex;
    bctx.textAlign = 'left';
    bctx.fillText('VERIFICATION LEDGER', 92, 110);

    bctx.textAlign = 'right';
    bctx.fillStyle = '#475569';
    bctx.fillText(cert.date.toUpperCase(), W - 86, 110);

    const rows: [string, string][] = [
      ['CERTIFICATE', cert.name],
      ['ISSUER', cert.issuer],
      ['CREDENTIAL ID', cert.credentialId || cert.status || 'VERIFIED'],
      ['SKILLS / FOCUS', cert.skills || 'Verified Proficiency'],
    ];

    let rowY = 235;
    for (const [label, val] of rows) {
      bctx.font = '700 24px "JetBrains Mono", monospace';
      bctx.fillStyle = '#64748b';
      bctx.textAlign = 'left';
      bctx.fillText(label, 92, rowY);

      bctx.font = '800 38px Inter, "Segoe UI", sans-serif';
      bctx.fillStyle = '#090d1a';
      const valLines = wrapLines(bctx, val, W - 490, 1);
      bctx.fillText(valLines[0] || val, 92, rowY + 46);

      bctx.fillStyle = 'rgba(15, 23, 42, 0.12)';
      bctx.fillRect(92, rowY + 70, W - 470, 2);
      rowY += 145;
    }

    drawVerificationMatrix(bctx, W - 310, 300, 210, `${cert.name}${cert.issuer}`, accentHex);

    bctx.font = '800 22px "JetBrains Mono", monospace';
    bctx.fillStyle = '#0f172a';
    bctx.textAlign = 'center';
    bctx.fillText('AUTHENTICATED', W - 205, 565);

    bctx.textAlign = 'left';
    bctx.fillStyle = accentHex;
    bctx.font = '800 26px "JetBrains Mono", monospace';
    bctx.fillText('CLICK TO FLIP  ·  DRAG TO SWING', 92, 905);
  }

  const pair = {
    frontImage: frontCanvas.toDataURL('image/png'),
    backImage: backCanvas.toDataURL('image/png'),
  };
  CACHE.set(key, pair);
  return pair;
}
