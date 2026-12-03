import { useRef } from 'react';
import { PAGE_MARGIN, PAGE_SIZES, mmToPx } from '../../config/songbook';
import { useElementSize } from '../../hooks/useElementSize';

/**
 * Shows the sheet at true page width, scaled down to fit the screen. When
 * printing, the scaling is dropped (see songbook.css) and the browser paginates.
 * `renderSummary(pageCount)` lets the page show the estimated page count above the preview.
 */
export default function SheetPreview({ pageSize, children, renderSummary }) {
  const frameRef = useRef(null);
  const paperRef = useRef(null);
  const frame = useElementSize(frameRef);
  const paper = useElementSize(paperRef);

  const page = PAGE_SIZES[pageSize];
  const pageWidthPx = mmToPx(page.width);
  const scale = frame.width > 0 ? Math.min(1, frame.width / pageWidthPx) : 1;

  // Columns only redistribute the text, so total height ÷ printable height ≈ pages.
  const marginPx = mmToPx(PAGE_MARGIN);
  const printableHeight = mmToPx(page.height) - marginPx * 2;
  const pageCount = paper.height > 0 ? Math.max(1, Math.ceil((paper.height - marginPx * 2 - 1) / printableHeight)) : 1;

  return (
    <>
      {renderSummary?.(pageCount)}
      <div className="sheet-preview" ref={frameRef} style={{ height: paper.height * scale || undefined }}>
        <div
          className="sheet-preview__paper"
          ref={paperRef}
          style={{ width: `${page.width}mm`, padding: `${PAGE_MARGIN}mm`, transform: `scale(${scale})` }}
        >
          {children}
        </div>
      </div>
    </>
  );
}
