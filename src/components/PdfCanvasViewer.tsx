import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfCanvasViewerProps {
  url: string;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({ url }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    setStatus('loading');
    container.innerHTML = '';

    const renderPdf = async () => {
      try {
        const loadingTask = pdfjsLib.getDocument({ url });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        const targetWidth = Math.max(container.clientWidth || 720, 320);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          if (cancelled) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const cssScale = targetWidth / baseViewport.width;
          const renderViewport = page.getViewport({ scale: cssScale * dpr });

          const canvas = document.createElement('canvas');
          canvas.width = Math.floor(renderViewport.width);
          canvas.height = Math.floor(renderViewport.height);
          canvas.style.width = '100%';
          canvas.style.height = 'auto';
          canvas.style.display = 'block';
          canvas.style.border = '1px solid rgba(58, 53, 80, 0.2)';
          canvas.style.background = '#ffffff';
          if (pageNum > 1) {
            canvas.style.marginTop = '16px';
          }

          const ctx = canvas.getContext('2d');
          if (!ctx) continue;

          await page.render({
            canvasContext: ctx,
            canvas,
            viewport: renderViewport,
          }).promise;

          if (!cancelled) {
            container.appendChild(canvas);
          }
        }

        if (!cancelled) {
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    renderPdf();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return (
    <div>
      {status === 'loading' && (
        <p
          style={{
            fontFamily: 'var(--mono)',
            fontSize: '11px',
            color: 'var(--ink-60)',
            margin: '12px 0',
          }}
        >
          Rendering CV PDF…
        </p>
      )}
      {status === 'error' && (
        <p
          style={{
            fontFamily: 'var(--mono)',
            fontSize: '11px',
            color: 'var(--ink)',
            margin: '12px 0',
          }}
        >
          Preview unavailable in this browser. Use the Download PDF button above
          to open the file directly.
        </p>
      )}
      <div
        ref={containerRef}
        style={{
          maxHeight: '66vh',
          overflowY: 'auto',
          paddingRight: '2px',
        }}
      />
    </div>
  );
};
