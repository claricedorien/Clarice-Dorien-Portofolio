import { getRoomItems, type RoomId } from '../data/portfolio';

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

function drawExhibitionSheet(
  canvas: HTMLCanvasElement,
  index: number,
  room: RoomId,
  img: HTMLImageElement | null,
) {
  const item = getRoomItems(room)[index];
  const ctx = canvas.getContext('2d')!;
  const isCert = room === 'certificates';

  // Museum paper mat backdrop
  ctx.fillStyle = isCert ? '#FFFBF9' : '#FFFDF8';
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

  // Soft tinted passe-partout well for landscape certificates / wide artwork
  ctx.fillStyle = isCert ? '#F7ECE8' : '#F6EEE0';
  ctx.fillRect(stageX, stageY, stageW, stageH);

  ctx.strokeStyle = isCert
    ? 'rgba(130, 88, 68, 0.14)'
    : 'rgba(58, 53, 80, 0.1)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(stageX, stageY, stageW, stageH);

  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const isPortraitOrNearSquare = imgRatio <= 1.05;

    // For portrait/square posters, give generous fill; for landscape certificates, preserve 100% unclipped inside mat
    const pad = isPortraitOrNearSquare ? 14 : 26;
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

    // Subtle paper drop shadow beneath the mounted sheet
    ctx.save();
    ctx.shadowColor = 'rgba(42, 34, 48, 0.16)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(drawX, drawY, drawW, drawH);
    ctx.restore();

    ctx.drawImage(img, drawX, drawY, drawW, drawH);

    // Hairline bevel around mounted print/certificate
    ctx.strokeStyle = 'rgba(58, 53, 80, 0.12)';
    ctx.lineWidth = 1;
    ctx.strokeRect(drawX, drawY, drawW, drawH);
  } else {
    // Graceful archival placeholder while local asset finishes decoding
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
    truncateText(ctx, item.title.toUpperCase(), stageW - 92),
    stageX,
    lineY + 38,
  );

  // Catalog number top-right of caption plaque
  ctx.textAlign = 'right';
  ctx.fillStyle = isCert ? '#8E5A47' : 'rgba(58, 53, 80, 0.56)';
  ctx.font = '500 18px "DM Mono", ui-monospace, monospace';
  ctx.fillText(
    `${isCert ? 'CERT' : 'WORK'} ${String(index + 1).padStart(2, '0')}`,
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
  room: RoomId = 'portfolio',
): HTMLCanvasElement {
  const key = getKey(room, index);
  const cached = canvasCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const item = getRoomItems(room)[index];
  const loadedImg = imageCache.get(item.imageUrl) ?? null;

  drawExhibitionSheet(canvas, index, room, loadedImg);
  canvasCache.set(key, canvas);

  // Trigger background load once if not yet cached
  if (!loadedImg) {
    ensureArtworkLoaded(index, room);
  }

  return canvas;
}

export function ensureArtworkLoaded(
  index: number,
  room: RoomId = 'portfolio',
): Promise<HTMLCanvasElement> {
  const key = getKey(room, index);
  const item = getRoomItems(room)[index];
  return loadImage(item.imageUrl).then((img) => {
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
  room: RoomId = 'portfolio',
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
    const room = (roomStr === 'certificates' ? 'certificates' : 'portfolio') as RoomId;
    const index = Number(idxStr);
    const item = getRoomItems(room)[index];
    if (!item) return;
    drawExhibitionSheet(canvas, index, room, imageCache.get(item.imageUrl) ?? null);
  });
  dataUrlCache.clear();
}
