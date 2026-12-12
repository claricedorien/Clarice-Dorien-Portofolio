import {
  getRoomItems,
  ROOMS_META,
  type PortfolioWork,
  type RoomId,
} from '../data/portfolio';

const W = 680;
const H = 916;

const imageCache = new Map<string, HTMLImageElement>();
const imagePromiseCache = new Map<string, Promise<HTMLImageElement | null>>();
const canvasCache = new Map<string, HTMLCanvasElement>();
const dataUrlCache = new Map<string, string>();
const listeners = new Set<(key: string) => void>();

function getKey(room: RoomId, index: number): string {
  return `${room}:${index}`;
}

export function subscribeArtworkUpdates(
  cb: (key: string) => void,
): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function loadImage(url: string): Promise<HTMLImageElement | null> {
  if (!url) return Promise.resolve(null);
  const existing = imageCache.get(url);
  if (existing) return Promise.resolve(existing);

  const pending = imagePromiseCache.get(url);
  if (pending) return pending;

  const promise = new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => {
      imageCache.set(url, img);
      resolve(img);
    };
    img.onerror = () => {
      resolve(null);
    };
    img.src = url;
  });

  imagePromiseCache.set(url, promise);
  return promise;
}

function truncateText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let clipped = text;
  while (clipped.length > 1 && ctx.measureText(`${clipped}…`).width > maxWidth) {
    clipped = clipped.slice(0, -1);
  }
  return `${clipped}…`;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
) {
  const ir = img.naturalWidth / img.naturalHeight;
  const dr = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;
  if (ir > dr) {
    sw = img.naturalHeight * dr;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / dr;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

const CREWREADY_EXTRA_URLS = [
  '/assets/web/crewready_hero.jpg',
  '/assets/web/crewready_char.png',
  '/assets/web/crewready_logo.png',
  '/assets/web/crewready_map.jpg',
] as const;

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

function drawCrewReadyStage(
  ctx: CanvasRenderingContext2D,
  item: PortfolioWork,
  stageX: number,
  stageY: number,
  stageW: number,
  stageH: number,
) {
  const heroImg = imageCache.get('/assets/web/crewready_hero.jpg') ?? null;
  const charImg = imageCache.get('/assets/web/crewready_char.png') ?? null;
  const logoImg = imageCache.get('/assets/web/crewready_logo.png') ?? null;
  const mapImg = imageCache.get('/assets/web/crewready_map.jpg') ?? null;

  ctx.fillStyle = '#E9F4F4';
  ctx.fillRect(stageX, stageY, stageW, stageH);

  // Outer browser window
  const wx = stageX + 20;
  const wy = stageY + 22;
  const ww = stageW - 40; // 568
  const wh = stageH - 122; // 616

  ctx.save();
  ctx.shadowColor = 'rgba(0, 72, 80, 0.18)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, wx, wy, ww, wh, 14);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = 'rgba(0, 72, 80, 0.16)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, wx, wy, ww, wh, 14);
  ctx.stroke();

  // Browser chrome
  ctx.fillStyle = '#F3F8F8';
  drawRoundedRect(ctx, wx + 1, wy + 1, ww - 2, 34, 13);
  ctx.fill();
  ctx.fillRect(wx + 1, wy + 18, ww - 2, 17);

  ['#E88B84', '#ECC46B', '#7CC68A'].forEach((dot, i) => {
    ctx.fillStyle = dot;
    ctx.beginPath();
    ctx.arc(wx + 18 + i * 14, wy + 18, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = 'rgba(0, 72, 80, 0.72)';
  ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
  ctx.fillText('crewready-inky.vercel.app', wx + 68, wy + 22);

  // Juara 3 pill right side of chrome bar
  ctx.fillStyle = '#00A888';
  drawRoundedRect(ctx, wx + ww - 148, wy + 8, 136, 19, 9);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 10px "DM Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('JUARA 3 NASIONAL', wx + ww - 80, wy + 21);
  ctx.textAlign = 'left';

  // Hero Screen (#scr-title exact layout)
  const sx = wx + 1;
  const sy = wy + 35;
  const sw = ww - 2;
  const sh = 358;

  ctx.save();
  ctx.beginPath();
  ctx.rect(sx, sy, sw, sh);
  ctx.clip();

  ctx.fillStyle = '#bfe3ec';
  ctx.fillRect(sx, sy, sw, sh);

  if (heroImg && heroImg.naturalWidth > 0) {
    drawCoverImage(ctx, heroImg, sx, sy, sw, sh);
  }

  // Soft legibility sky wash on the left half (matching web contrast)
  const grad = ctx.createLinearGradient(sx, sy, sx + sw * 0.78, sy);
  grad.addColorStop(0, 'rgba(191, 227, 236, 0.76)');
  grad.addColorStop(0.65, 'rgba(191, 227, 236, 0.34)');
  grad.addColorStop(1, 'rgba(191, 227, 236, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(sx, sy, sw, sh);

  // Recruiter character right side (#title-char)
  if (charImg && charImg.naturalWidth > 0) {
    const chRatio = charImg.naturalWidth / charImg.naturalHeight;
    const chH = sh * 0.94;
    const chW = chH * chRatio;
    const chX = sx + sw - chW - 14;
    const chY = sy + sh - chH + 8;
    ctx.save();
    ctx.shadowColor = 'rgba(0, 72, 80, 0.25)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
    ctx.drawImage(charImg, chX, chY, chW, chH);
    ctx.restore();
  }

  // Left Copy Column (.title-copy)
  const lx = sx + 28;
  const maxCopyW = 308;

  // Logo icon + CrewReady wordmark
  if (logoImg && logoImg.naturalWidth > 0) {
    ctx.drawImage(logoImg, lx, sy + 28, 34, 34);
  }
  ctx.font = '800 22px system-ui, -apple-system, sans-serif';
  ctx.fillStyle = '#004850';
  const crewW = ctx.measureText('Crew').width;
  ctx.fillText('Crew', lx + 42, sy + 52);
  ctx.fillStyle = '#00A888';
  ctx.fillText('Ready', lx + 42 + crewW, sy + 52);

  // H1 Exact headline from crewready-inky.vercel.app
  ctx.fillStyle = '#004850';
  ctx.font = '800 24px system-ui, -apple-system, sans-serif';
  const nextY = drawWrappedText(
    ctx,
    'Latihan ngomong sama tamu, sebelum ketemu tamu beneran.',
    lx,
    sy + 94,
    maxCopyW,
    29,
  );

  // Subtitle
  ctx.fillStyle = '#24585E';
  ctx.font = '500 13.5px system-ui, -apple-system, sans-serif';
  const subEndY = drawWrappedText(
    ctx,
    'Roleplay suara dengan tamu dan rekruter AI: dari hotel di Bali sampai wawancara kapal pesiar.',
    lx,
    nextY + 8,
    maxCopyW,
    18,
  );

  // Action buttons: Primary 3D Teal "Mulai latihan" + Translucent White "Lihat demo"
  const btnY = subEndY + 12;
  ctx.fillStyle = '#00705C';
  drawRoundedRect(ctx, lx, btnY + 4, 146, 38, 11);
  ctx.fill();
  ctx.fillStyle = '#00A888';
  drawRoundedRect(ctx, lx, btnY, 146, 38, 11);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 13.5px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Mulai latihan', lx + 73, btnY + 24);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  drawRoundedRect(ctx, lx + 156, btnY + 1, 112, 38, 11);
  ctx.fill();
  ctx.fillStyle = '#004850';
  ctx.fillText('Lihat demo', lx + 212, btnY + 25);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#3A6B70';
  ctx.font = '500 11px system-ui, -apple-system, sans-serif';
  ctx.fillText('Gratis · pakai Chrome dan headset', lx, btnY + 58);

  ctx.restore();

  // Bottom mini-screens inside browser (#scr-map + #scr-session HUD)
  const subY = sy + sh + 16;
  const cardW = (ww - 48) / 2;
  const cardH = wh - (subY - wy) - 18;

  // Mini Card 1: Career Map (#scr-map)
  const mX = wx + 18;
  ctx.fillStyle = '#E9F4F1';
  drawRoundedRect(ctx, mX, subY, cardW, cardH, 10);
  ctx.fill();
  ctx.strokeStyle = '#DCEFEB';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, mX, subY, cardW, cardH, 10);
  ctx.stroke();

  if (mapImg && mapImg.naturalWidth > 0) {
    ctx.save();
    drawRoundedRect(ctx, mX + 10, subY + 10, cardW - 20, cardH - 58, 8);
    ctx.clip();
    drawCoverImage(ctx, mapImg, mX + 10, subY + 10, cardW - 20, cardH - 58);
    // Career route pins overlay
    ctx.strokeStyle = '#F5B82E';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(mX + 76, subY + 86);
    ctx.lineTo(mX + 122, subY + 62);
    ctx.lineTo(mX + 164, subY + 108);
    ctx.lineTo(mX + 214, subY + 114);
    ctx.stroke();
    ctx.setLineDash([]);
    [
      [mX + 76, subY + 86],
      [mX + 122, subY + 62],
      [mX + 164, subY + 108],
      [mX + 214, subY + 114],
    ].forEach(([px, py], i) => {
      ctx.fillStyle = i === 0 ? '#00A888' : '#F26B4F';
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
    ctx.restore();
  }
  ctx.fillStyle = '#06343A';
  ctx.font = '700 13px system-ui, -apple-system, sans-serif';
  ctx.fillText('Career Map · Bali → Cruise', mX + 12, subY + cardH - 27);
  ctx.fillStyle = '#557A7E';
  ctx.font = '500 10.5px "DM Mono", ui-monospace, monospace';
  ctx.fillText('JOB READINESS PASSPORT', mX + 12, subY + cardH - 11);

  // Mini Card 2: AI Roleplay HUD (#scr-session)
  const hX = mX + cardW + 12;
  ctx.fillStyle = '#00262C';
  drawRoundedRect(ctx, hX, subY, cardW, cardH, 10);
  ctx.fill();

  // Mood Meter Pill
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  drawRoundedRect(ctx, hX + 12, subY + 14, cardW - 24, 28, 99);
  ctx.fill();
  ctx.fillStyle = '#22A06B';
  drawRoundedRect(ctx, hX + 42, subY + 23, 128, 10, 5);
  ctx.fill();
  ctx.fillStyle = '#FFF8F0';
  ctx.font = '600 11px system-ui, -apple-system, sans-serif';
  ctx.fillText('😊 Guest Mood · 82', hX + 20, subY + 32);

  // Dialogue Box
  ctx.fillStyle = '#00A888';
  drawRoundedRect(ctx, hX + 12, subY + 54, 108, 20, 6);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 10px "DM Mono", ui-monospace, monospace';
  ctx.fillText('AI RECRUITER', hX + 20, subY + 68);

  ctx.fillStyle = '#FFF8F0';
  ctx.font = '600 13px system-ui, -apple-system, sans-serif';
  drawWrappedText(
    ctx,
    '"Welcome aboard! How would you handle a late check-in?"',
    hX + 12,
    subY + 92,
    cardW - 24,
    18,
  );

  // Controls row (Mic & Whisper Hint)
  ctx.fillStyle = '#F26B4F';
  ctx.beginPath();
  ctx.arc(hX + cardW / 2, subY + cardH - 28, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 12px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🎙', hX + cardW / 2, subY + cardH - 23);
  ctx.textAlign = 'left';

  ctx.fillStyle = '#BFE0DC';
  ctx.font = '500 10px "DM Mono", ui-monospace, monospace';
  ctx.fillText('🤫 BISIKAN', hX + 14, subY + cardH - 24);
  ctx.textAlign = 'right';
  ctx.fillText('📜 LOG', hX + cardW - 14, subY + cardH - 24);
  ctx.textAlign = 'left';

  // Bottom 3 spec pills beneath browser window
  const metricY = stageY + stageH - 80;
  const pillW = (stageW - 56) / 3;
  item.boardSpec!.metrics.forEach((m, i) => {
    const px = stageX + 20 + i * (pillW + 8);
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, px, metricY, pillW, 56, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0, 72, 80, 0.16)';
    drawRoundedRect(ctx, px, metricY, pillW, 56, 8);
    ctx.stroke();

    ctx.fillStyle = '#00A888';
    ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
    ctx.fillText(`FITUR 0${i + 1}`, px + 12, metricY + 22);
    ctx.fillStyle = '#06343A';
    ctx.font = '600 13px "Newsreader", Georgia, serif';
    ctx.fillText(truncateText(ctx, m, pillW - 22), px + 12, metricY + 42);
  });
}

function drawUiuxStage(
  ctx: CanvasRenderingContext2D,
  item: PortfolioWork,
  img: HTMLImageElement | null,
  stageX: number,
  stageY: number,
  stageW: number,
  stageH: number,
) {
  const spec = item.boardSpec!;
  ctx.fillStyle = spec.bgTint;
  ctx.fillRect(stageX, stageY, stageW, stageH);

  // Faint Figma blueprint dot grid
  ctx.fillStyle = 'rgba(58, 53, 80, 0.08)';
  for (let gx = stageX + 22; gx < stageX + stageW - 14; gx += 26) {
    for (let gy = stageY + 22; gy < stageY + stageH - 14; gy += 26) {
      ctx.fillRect(gx, gy, 2, 2);
    }
  }

  // Figma artboard selection frame
  const bx = stageX + 26;
  const by = stageY + 46;
  const bw = stageW - 52;
  const bh = stageH - 178;

  ctx.fillStyle = spec.accent;
  ctx.font = '500 14px "DM Mono", ui-monospace, monospace';
  ctx.fillText(spec.frameTag, bx, by - 12);

  // Selection outline + corner handles
  ctx.strokeStyle = spec.accent;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(bx, by, bw, bh);
  const handles = [
    [bx - 4, by - 4],
    [bx + bw - 4, by - 4],
    [bx - 4, by + bh - 4],
    [bx + bw - 4, by + bh - 4],
  ];
  ctx.fillStyle = '#FFFFFF';
  handles.forEach(([hx, hy]) => {
    ctx.fillRect(hx, hy, 8, 8);
    ctx.strokeRect(hx, hy, 8, 8);
  });

  if (spec.variant === 'figma-mobile') {
    // Dual mobile artboard cards inside Figma canvas
    const phoneW = 228;
    const phoneH = bh - 36;
    const leftPhoneX = bx + 28;
    const phoneY = by + 18;

    // Phone 1 (hero real visual preview)
    ctx.save();
    ctx.shadowColor = 'rgba(58, 53, 80, 0.14)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, leftPhoneX, phoneY, phoneW, phoneH, 22);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(58, 53, 80, 0.16)';
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, leftPhoneX, phoneY, phoneW, phoneH, 22);
    ctx.stroke();

    // Notch & status bar
    ctx.fillStyle = '#1E1B2B';
    drawRoundedRect(ctx, leftPhoneX + phoneW / 2 - 28, phoneY + 10, 56, 8, 4);
    ctx.fill();

    // Embedded visual frame inside Phone 1
    if (img && img.naturalWidth > 0) {
      ctx.save();
      drawRoundedRect(ctx, leftPhoneX + 12, phoneY + 28, phoneW - 24, 290, 12);
      ctx.clip();
      drawCoverImage(ctx, img, leftPhoneX + 12, phoneY + 28, phoneW - 24, 290);
      ctx.restore();
    }

    ctx.fillStyle = '#3A3550';
    ctx.font = '600 18px "Oswald", sans-serif';
    ctx.fillText(truncateText(ctx, item.title.toUpperCase(), phoneW - 28), leftPhoneX + 14, phoneY + 344);
    ctx.fillStyle = 'rgba(58, 53, 80, 0.65)';
    ctx.font = '400 13px "DM Mono", ui-monospace, monospace';
    ctx.fillText(truncateText(ctx, item.client, phoneW - 28), leftPhoneX + 14, phoneY + 366);

    ctx.fillStyle = spec.accent;
    drawRoundedRect(ctx, leftPhoneX + 14, phoneY + 382, phoneW - 28, 36, 8);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 12px "DM Mono", ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('OPEN PROTOTYPE →', leftPhoneX + phoneW / 2, phoneY + 404);
    ctx.textAlign = 'left';

    // Phone 2 / Component Stack card
    const rightX = leftPhoneX + phoneW + 24;
    const rightW = bw - (rightX - bx) - 24;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, rightX, phoneY + 20, rightW, phoneH - 40, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(58, 53, 80, 0.14)';
    ctx.stroke();

    ctx.fillStyle = spec.accent;
    ctx.font = '500 12px "DM Mono", ui-monospace, monospace';
    ctx.fillText('UI FLOW SPECS', rightX + 18, phoneY + 52);

    spec.columns.forEach((col, i) => {
      const cy = phoneY + 76 + i * 96;
      ctx.fillStyle = spec.bgTint;
      drawRoundedRect(ctx, rightX + 16, cy, rightW - 32, 76, 10);
      ctx.fill();
      ctx.fillStyle = '#3A3550';
      ctx.font = '500 15px "Newsreader", Georgia, serif';
      ctx.fillText(truncateText(ctx, col, rightW - 52), rightX + 26, cy + 32);
      ctx.fillStyle = 'rgba(58, 53, 80, 0.62)';
      ctx.font = '400 11px "DM Mono", ui-monospace, monospace';
      ctx.fillText(`STEP 0${i + 1} · INTERACTIVE`, rightX + 26, cy + 54);
    });
  } else {
    // Desktop Browser Wireframe + Real Visual Hero inside Figma Frame
    const winX = bx + 18;
    const winY = by + 18;
    const winW = bw - 36;
    const winH = bh - 36;

    ctx.save();
    ctx.shadowColor = 'rgba(58, 53, 80, 0.14)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, winX, winY, winW, winH, 12);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = 'rgba(58, 53, 80, 0.16)';
    drawRoundedRect(ctx, winX, winY, winW, winH, 12);
    ctx.stroke();

    // Browser Chrome Bar
    ctx.fillStyle = '#F7F5FA';
    ctx.fillRect(winX + 1, winY + 1, winW - 2, 34);
    ['#E88B84', '#ECC46B', '#7CC68A'].forEach((dot, i) => {
      ctx.fillStyle = dot;
      ctx.beginPath();
      ctx.arc(winX + 18 + i * 14, winY + 18, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = 'rgba(58, 53, 80, 0.55)';
    ctx.font = '400 11px "DM Mono", ui-monospace, monospace';
    const cleanUrl = item.driveUrl.includes('drive.google.com')
      ? `figma.com/clarice-dorien/${item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
      : item.driveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
    ctx.fillText(
      truncateText(ctx, cleanUrl, winW - 92),
      winX + 68,
      winY + 22,
    );

    // Split Hero Inside Browser
    const heroY = winY + 52;
    const colW = (winW - 56) / 2;
    ctx.fillStyle = spec.accent;
    ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
    ctx.fillText(truncateText(ctx, item.discipline.toUpperCase(), colW), winX + 20, heroY + 24);

    ctx.fillStyle = '#3A3550';
    ctx.font = '600 28px "Oswald", sans-serif';
    const titleWords = item.title.toUpperCase().split(' ');
    const line1 = titleWords.slice(0, 2).join(' ');
    const line2 = titleWords.slice(2).join(' ');
    ctx.fillText(truncateText(ctx, line1, colW), winX + 20, heroY + 60);
    if (line2) {
      ctx.fillText(truncateText(ctx, line2, colW), winX + 20, heroY + 92);
    }

    ctx.fillStyle = 'rgba(58, 53, 80, 0.7)';
    ctx.font = 'italic 400 15px "Newsreader", Georgia, serif';
    ctx.fillText(truncateText(ctx, item.client, colW), winX + 20, heroY + 124);

    // Primary UI CTA pill in wireframe
    ctx.fillStyle = spec.accent;
    drawRoundedRect(ctx, winX + 20, heroY + 148, 152, 34, 6);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
    ctx.fillText('EXPLORE FLOW →', winX + 36, heroY + 169);

    // Embedded Visual Preview Right Column
    const prevX = winX + 28 + colW;
    if (img && img.naturalWidth > 0) {
      ctx.save();
      drawRoundedRect(ctx, prevX, heroY + 6, colW, 250, 10);
      ctx.clip();
      drawCoverImage(ctx, img, prevX, heroY + 6, colW, 250);
      ctx.restore();
      ctx.strokeStyle = 'rgba(58, 53, 80, 0.14)';
      drawRoundedRect(ctx, prevX, heroY + 6, colW, 250, 10);
      ctx.stroke();
    }

    // Bottom 3 wireframe module cards inside desktop canvas
    const cardY = winY + winH - 122;
    const cardW = (winW - 60) / 3;
    spec.columns.forEach((col, i) => {
      const cx = winX + 20 + i * (cardW + 10);
      ctx.fillStyle = spec.bgTint;
      drawRoundedRect(ctx, cx, cardY, cardW, 92, 8);
      ctx.fill();
      ctx.fillStyle = spec.accent;
      ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
      ctx.fillText(`0${i + 1}`, cx + 12, cardY + 24);
      ctx.fillStyle = '#3A3550';
      ctx.font = '500 14px "Newsreader", Georgia, serif';
      ctx.fillText(truncateText(ctx, col, cardW - 24), cx + 12, cardY + 52);
      ctx.fillStyle = 'rgba(58, 53, 80, 0.58)';
      ctx.font = '400 10.5px "DM Mono", ui-monospace, monospace';
      ctx.fillText('FIGMA COMPONENT', cx + 12, cardY + 74);
    });
  }

  // Bottom metric pills under Figma selection box
  const metricY = stageY + stageH - 96;
  const pillW = (stageW - 68) / 3;
  spec.metrics.forEach((m, i) => {
    const px = stageX + 26 + i * (pillW + 8);
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, px, metricY, pillW, 56, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(58, 53, 80, 0.14)';
    drawRoundedRect(ctx, px, metricY, pillW, 56, 8);
    ctx.stroke();

    ctx.fillStyle = spec.accent;
    ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
    ctx.fillText(`SPEC 0${i + 1}`, px + 12, metricY + 22);
    ctx.fillStyle = '#3A3550';
    ctx.font = '500 13px "Newsreader", Georgia, serif';
    ctx.fillText(truncateText(ctx, m, pillW - 22), px + 12, metricY + 42);
  });
}

function drawSocialCalendarStage(
  ctx: CanvasRenderingContext2D,
  item: PortfolioWork,
  stageX: number,
  stageY: number,
  stageW: number,
  stageH: number,
) {
  const spec = item.boardSpec!;
  ctx.fillStyle = spec.bgTint;
  ctx.fillRect(stageX, stageY, stageW, stageH);

  const sx = stageX + 24;
  const sy = stageY + 26;
  const sw = stageW - 48;
  const sh = stageH - 52;

  // Spreadsheet paper sheet
  ctx.save();
  ctx.shadowColor = 'rgba(58, 53, 80, 0.14)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = '#FFFFFF';
  drawRoundedRect(ctx, sx, sy, sw, sh, 12);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = 'rgba(58, 53, 80, 0.16)';
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, sx, sy, sw, sh, 12);
  ctx.stroke();

  // Top Google Sheets Emerald / Accent Header Bar
  ctx.fillStyle = '#1E7E52';
  drawRoundedRect(ctx, sx, sy, sw, 64, 12);
  ctx.fill();
  ctx.fillRect(sx, sy + 44, sw, 20);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '500 13px "DM Mono", ui-monospace, monospace';
  ctx.fillText(spec.frameTag, sx + 20, sy + 27);
  ctx.font = 'italic 400 16px "Newsreader", Georgia, serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.fillText(`Managed by Clarice Dorien · ${item.client}`, sx + 20, sy + 50);

  // 3 Highlight Summary Chips
  const chipY = sy + 82;
  const chipW = (sw - 52) / 3;
  spec.metrics.forEach((m, i) => {
    const cx = sx + 18 + i * (chipW + 8);
    ctx.fillStyle = spec.bgTint;
    drawRoundedRect(ctx, cx, chipY, chipW, 56, 8);
    ctx.fill();
    ctx.fillStyle = spec.accent;
    ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
    ctx.fillText(`TRACK 0${i + 1}`, cx + 10, chipY + 21);
    ctx.fillStyle = '#3A3550';
    ctx.font = '500 13.5px "Newsreader", Georgia, serif';
    ctx.fillText(truncateText(ctx, m, chipW - 18), cx + 10, chipY + 41);
  });

  // Table Headers
  const tx = sx + 18;
  const ty = chipY + 78;
  const tw = sw - 36;
  ctx.fillStyle = '#F5F2EC';
  ctx.fillRect(tx, ty, tw, 36);
  ctx.strokeStyle = 'rgba(58, 53, 80, 0.14)';
  ctx.strokeRect(tx, ty, tw, 36);

  const colOffsets = [12, Math.floor(tw * 0.34), Math.floor(tw * 0.69)];
  ctx.fillStyle = '#3A3550';
  ctx.font = '500 11.5px "DM Mono", ui-monospace, monospace';
  spec.columns.forEach((col, i) => {
    ctx.fillText(col, tx + colOffsets[i], ty + 23);
  });

  // 6 Structured Spreadsheet Rows
  const sampleRows = [
    ['WK 01 · EDUCATE', 'Reels + Script', 'Strong opening hook'],
    ['WK 01 · ENGAGE', 'Carousel Swipe', 'Saveable checklist CTA'],
    ['WK 02 · PROOF', 'Story & Showcase', 'Brand trust highlight'],
    ['WK 02 · PRODUCT', 'Studio Shoot Cut', 'CapCut rhythmic edit'],
    ['WK 03 · SERIES', 'Weekly Deep Dive', 'Targeted niche caption'],
    ['WK 04 · REVIEW', 'Insights & Audit', 'Optimize top formats'],
  ];

  const rowH = 54;
  sampleRows.forEach((row, rIdx) => {
    const ry = ty + 36 + rIdx * rowH;
    ctx.fillStyle = rIdx % 2 === 0 ? '#FFFFFF' : '#FCFBF8';
    ctx.fillRect(tx, ry, tw, rowH);
    ctx.strokeStyle = 'rgba(58, 53, 80, 0.1)';
    ctx.strokeRect(tx, ry, tw, rowH);

    // Pillar pill col 0
    ctx.fillStyle = spec.bgTint;
    drawRoundedRect(ctx, tx + 10, ry + 13, 152, 28, 6);
    ctx.fill();
    ctx.fillStyle = spec.accent;
    ctx.font = '500 11px "DM Mono", ui-monospace, monospace';
    ctx.fillText(row[0], tx + 20, ry + 31);

    ctx.fillStyle = '#3A3550';
    ctx.font = '500 14px "Newsreader", Georgia, serif';
    ctx.fillText(row[1], tx + colOffsets[1], ry + 31);

    ctx.fillStyle = 'rgba(58, 53, 80, 0.72)';
    ctx.font = 'italic 400 13.5px "Newsreader", Georgia, serif';
    ctx.fillText(row[2], tx + colOffsets[2], ry + 31);
  });

  // Footer Google Sheets Bar
  const fy = sy + sh - 56;
  ctx.fillStyle = '#3A3550';
  drawRoundedRect(ctx, tx, fy, tw, 38, 8);
  ctx.fill();
  ctx.fillStyle = '#FFF9EC';
  ctx.font = '500 12px "DM Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('LIVE GOOGLE SHEETS LINK ATTACHED IN CASE STUDY →', tx + tw / 2, fy + 24);
  ctx.textAlign = 'left';
}

function drawExhibitionSheet(
  canvas: HTMLCanvasElement,
  index: number,
  room: RoomId,
  img: HTMLImageElement | null,
) {
  const item = getRoomItems(room)[index];
  if (!item) return;
  const ctx = canvas.getContext('2d')!;
  const isCert = room === 'certificates';
  const isVideo = room === 'video';
  const meta = ROOMS_META[room];

  // Museum paper mat backdrop
  ctx.fillStyle = isCert
    ? '#FFFBF9'
    : room === 'uiux'
      ? '#FAF9FE'
      : isVideo
        ? '#F9F5F0'
        : '#FFFDF8';
  ctx.fillRect(0, 0, W, H);

  // Subtle archival outer border
  ctx.strokeStyle = isCert
    ? 'rgba(130, 88, 68, 0.22)'
    : 'rgba(58, 53, 80, 0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, W - 36, H - 36);

  // Inner image stage (portrait mat area, keeping room for clean museum plaque below)
  const stageX = 36;
  const stageY = 36;
  const stageW = W - 72; // 608
  const stageH = H - 178; // 738

  // Bespoke artboards for CrewReady Live Web, Figma UI/UX or Spreadsheet Planners
  if (item.boardSpec?.variant === 'crewready-live') {
    drawCrewReadyStage(ctx, item, stageX, stageY, stageW, stageH);
  } else if (item.boardSpec?.variant === 'sheet-calendar') {
    drawSocialCalendarStage(ctx, item, stageX, stageY, stageW, stageH);
  } else if (
    item.boardSpec?.variant === 'figma-web' ||
    item.boardSpec?.variant === 'figma-mobile'
  ) {
    drawUiuxStage(ctx, item, img, stageX, stageY, stageW, stageH);
  } else {
    // Museum passe-partout well
    ctx.fillStyle = isVideo
      ? '#211E2B'
      : isCert
        ? '#F7ECE8'
        : room === 'social'
          ? '#F9ECE2'
          : '#F6EEE0';
    ctx.fillRect(stageX, stageY, stageW, stageH);

    ctx.strokeStyle = isCert
      ? 'rgba(130, 88, 68, 0.14)'
      : 'rgba(58, 53, 80, 0.1)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(stageX, stageY, stageW, stageH);

    // Optional cinema sprocket strip for Video room
    if (isVideo) {
      ctx.fillStyle = 'rgba(255, 249, 236, 0.14)';
      for (let sy = stageY + 24; sy < stageY + stageH - 24; sy += 44) {
        drawRoundedRect(ctx, stageX + 12, sy, 14, 22, 3);
        ctx.fill();
        drawRoundedRect(ctx, stageX + stageW - 26, sy, 14, 22, 3);
        ctx.fill();
      }
    }

    if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const isPortraitOrNearSquare = imgRatio <= 1.05;

      const pad = isVideo
        ? 38
        : isPortraitOrNearSquare
          ? 14
          : 26;
      const maxW = stageW - pad * 2;
      const maxH = stageH - pad * 2;
      let drawW = maxW;
      let drawH = drawW / imgRatio;
      if (drawH > maxH) {
        drawH = maxH;
        drawW = drawH * imgRatio;
      }
      const drawX = stageX + (stageW - drawW) / 2;
      const drawY = stageY + (stageH - drawH) / 2;

      ctx.save();
      ctx.shadowColor = isVideo
        ? 'rgba(0, 0, 0, 0.45)'
        : 'rgba(42, 34, 48, 0.16)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(drawX, drawY, drawW, drawH);
      ctx.restore();

      ctx.drawImage(img, drawX, drawY, drawW, drawH);

      ctx.strokeStyle = isVideo
        ? 'rgba(255, 249, 236, 0.25)'
        : 'rgba(58, 53, 80, 0.12)';
      ctx.lineWidth = 1;
      ctx.strokeRect(drawX, drawY, drawW, drawH);

      // Subtle cinema play badge for Video frames
      if (isVideo) {
        const cx = drawX + drawW / 2;
        const cy = drawY + drawH / 2;
        ctx.save();
        ctx.fillStyle = 'rgba(30, 27, 43, 0.72)';
        ctx.beginPath();
        ctx.arc(cx, cy, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 249, 236, 0.9)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#FFF9EC';
        ctx.beginPath();
        ctx.moveTo(cx - 10, cy - 14);
        ctx.lineTo(cx + 16, cy);
        ctx.lineTo(cx - 10, cy + 14);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Top film reel tag
        ctx.fillStyle = 'rgba(255, 249, 236, 0.72)';
        ctx.font = '500 14px "DM Mono", ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText('▶ GOOGLE DRIVE VIDEO REEL', stageX + stageW / 2, stageY + 34);
        ctx.textAlign = 'left';
      }
    } else {
      ctx.fillStyle = isCert ? '#EDDCD6' : '#EDE2CE';
      ctx.fillRect(stageX + 24, stageY + 24, stageW - 48, stageH - 48);
      ctx.fillStyle = '#3A3550';
      ctx.textAlign = 'center';
      ctx.font = '600 42px "Oswald", sans-serif';
      ctx.fillText(item.title.toUpperCase(), W / 2, stageY + stageH / 2 - 10);
      ctx.font = 'italic 400 26px "Newsreader", Georgia, serif';
      ctx.fillStyle = 'rgba(58, 53, 80, 0.72)';
      ctx.fillText(item.client, W / 2, stageY + stageH / 2 + 34);
      ctx.textAlign = 'left';
    }
  }

  // Museum caption plaque strip at bottom
  const lineY = stageY + stageH + 22;
  ctx.strokeStyle = isCert
    ? 'rgba(130, 88, 68, 0.22)'
    : 'rgba(58, 53, 80, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(stageX, lineY);
  ctx.lineTo(stageX + stageW, lineY);
  ctx.stroke();

  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#3A3550';
  ctx.font = '600 28px "Oswald", sans-serif';
  ctx.fillText(
    truncateText(ctx, item.title.toUpperCase(), stageW - 110),
    stageX,
    lineY + 38,
  );

  // Catalog number top-right of caption plaque
  ctx.textAlign = 'right';
  ctx.fillStyle = isCert ? '#8E5A47' : 'rgba(58, 53, 80, 0.56)';
  ctx.font = '500 18px "DM Mono", ui-monospace, monospace';
  ctx.fillText(
    `${meta.badgePrefix} ${String(index + 1).padStart(2, '0')}`,
    stageX + stageW,
    lineY + 34,
  );
  ctx.textAlign = 'left';

  ctx.fillStyle = 'rgba(58, 53, 80, 0.78)';
  ctx.font = 'italic 400 21px "Newsreader", Georgia, serif';
  ctx.fillText(
    truncateText(ctx, `${item.client} · ${item.year}`, stageW),
    stageX,
    lineY + 70,
  );

  ctx.fillStyle = isCert ? '#8E5A47' : 'rgba(58, 53, 80, 0.58)';
  ctx.font = '400 16px "DM Mono", ui-monospace, monospace';
  ctx.fillText(
    truncateText(ctx, item.shortLabel.toUpperCase(), stageW),
    stageX,
    lineY + 98,
  );
}

export function getArtworkCanvas(
  index: number,
  room: RoomId = 'design',
): HTMLCanvasElement {
  const key = getKey(room, index);
  const cached = canvasCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const item = getRoomItems(room)[index];
  const loadedImg = item ? (imageCache.get(item.imageUrl) ?? null) : null;

  drawExhibitionSheet(canvas, index, room, loadedImg);
  canvasCache.set(key, canvas);

  if (item && !loadedImg && item.imageUrl) {
    ensureArtworkLoaded(index, room);
  }

  return canvas;
}

export function ensureArtworkLoaded(
  index: number,
  room: RoomId = 'design',
): Promise<HTMLCanvasElement> {
  const key = getKey(room, index);
  const item = getRoomItems(room)[index];
  if (!item) {
    return Promise.resolve(getArtworkCanvas(0, room));
  }
  const extraUrls =
    item.boardSpec?.variant === 'crewready-live'
      ? CREWREADY_EXTRA_URLS
      : [];
  return Promise.all([
    loadImage(item.imageUrl),
    ...extraUrls.map((u) => loadImage(u)),
  ]).then(([img]) => {
    const canvas = canvasCache.get(key) ?? document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    drawExhibitionSheet(canvas, index, room, img);
    canvasCache.set(key, canvas);
    dataUrlCache.delete(key);
    listeners.forEach((cb) => cb(key));
    return canvas;
  });
}

export function preloadRoomArtwork(
  room: RoomId,
  onItemLoaded?: (index: number, canvas: HTMLCanvasElement) => void,
): Promise<void> {
  const items = getRoomItems(room);
  return Promise.all(
    items.map(async (item) => {
      const canvas = await ensureArtworkLoaded(item.index, room);
      onItemLoaded?.(item.index, canvas);
    }),
  ).then(() => undefined);
}

export function getArtworkDataUrl(
  index: number,
  room: RoomId = 'design',
): string {
  const key = getKey(room, index);
  const cached = dataUrlCache.get(key);
  if (cached) return cached;

  const canvas = getArtworkCanvas(index, room);
  const url = canvas.toDataURL('image/jpeg', 0.9);
  dataUrlCache.set(key, url);
  return url;
}

export function clearArtworkCache(): void {
  canvasCache.clear();
  dataUrlCache.clear();
}

export function rerenderArtworkCache(): void {
  canvasCache.forEach((canvas, key) => {
    const [roomStr, idxStr] = key.split(':');
    const room = (
      roomStr in ROOMS_META ? roomStr : 'design'
    ) as RoomId;
    const index = Number(idxStr);
    const item = getRoomItems(room)[index];
    if (!item) return;
    drawExhibitionSheet(
      canvas,
      index,
      room,
      imageCache.get(item.imageUrl) ?? null,
    );
  });
  dataUrlCache.clear();
}
