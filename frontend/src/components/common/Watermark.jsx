import React from 'react';

const WATERMARK_SVG = encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" width="340" height="220" viewBox="0 0 340 220">
  <g transform="rotate(-24 170 110)">
    <text
      x="170"
      y="105"
      text-anchor="middle"
      font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
      font-size="14"
      font-weight="700"
      letter-spacing="1.2"
      fill="rgba(15, 118, 110, 0.085)"
      stroke="rgba(255, 255, 255, 0.06)"
      stroke-width="0.4"
    >
      Created by Sujit Kumar Malla
    </text>
  </g>
</svg>
`);

/**
 * Full-viewport non-interactive watermark rendered across all pages from first to last.
 */
const Watermark = () => {
    return (
        <div
            aria-hidden="true"
            className="fixed inset-0 pointer-events-none select-none z-[9990]"
            style={{
                backgroundImage: `url("data:image/svg+xml,${WATERMARK_SVG}")`,
                backgroundRepeat: 'repeat',
                backgroundSize: '340px 220px',
            }}
        />
    );
};

export default Watermark;
