import React, { useCallback, useEffect, useState } from 'react';

export function useFitFontSize(
  wrapperRef: React.RefObject<HTMLDivElement | null>,
  text: string,
  min = 15,
  max = 22
): number {
  const [fontSize, setFontSize] = useState(18);

  const calculateFit = useCallback(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || !text) return;

    const availableWidth = wrapper.clientWidth;
    const availableHeight = wrapper.clientHeight;
    if (availableWidth < 100 || availableHeight < 60) return;

    const measureDiv = document.createElement('div');
    measureDiv.style.position = 'fixed';
    measureDiv.style.top = '-9999px';
    measureDiv.style.left = '-9999px';
    measureDiv.style.visibility = 'hidden';
    measureDiv.style.pointerEvents = 'none';
    measureDiv.style.width = `${availableWidth}px`;
    measureDiv.style.boxSizing = 'border-box';
    measureDiv.style.fontFamily = 'Georgia, serif';
    measureDiv.style.lineHeight = '1.625';
    measureDiv.style.whiteSpace = 'normal';
    measureDiv.style.wordBreak = 'break-word';

    const parts = text.split(/(▢▢▢▢▢▢▢▢)/g);
    measureDiv.innerHTML = parts
      .map((part) =>
        part === '▢▢▢▢▢▢▢▢'
          ? '<span style="display:inline-block;min-width:4rem;padding:0 0.35em;">▢▢▢▢▢▢▢</span>'
          : `<span>${part.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</span>`
      )
      .join('');

    document.body.appendChild(measureDiv);

    try {
      let bestSize = min;
      for (let size = max; size >= min; size -= 0.5) {
        measureDiv.style.fontSize = `${size}px`;
        if (measureDiv.scrollHeight <= availableHeight - 6) {
          bestSize = size;
          break;
        }
      }
      setFontSize(bestSize);
    } finally {
      document.body.removeChild(measureDiv);
    }
  }, [text, min, max, wrapperRef]);

  useEffect(() => {
    calculateFit();
    const t1 = setTimeout(calculateFit, 60);
    const t2 = setTimeout(calculateFit, 200);
    const t3 = setTimeout(calculateFit, 400);

    const wrapper = wrapperRef.current;
    if (!wrapper) {
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
        clearTimeout(t3);
      };
    }

    const ro = new ResizeObserver(calculateFit);
    ro.observe(wrapper);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      ro.disconnect();
    };
  }, [calculateFit, wrapperRef]);

  return fontSize;
}

