import { useCallback, useEffect, useMemo, useState } from "react";
import type { UIEvent } from "react";
import type { Photo } from "../types/photo";

interface VirtualGridOptions {
  items: Photo[];
  containerWidth: number;
  scrollTop: number;
  viewportHeight: number;
  minCardWidth: number;
  gap: number;
  rowHeight: number;
  overscan?: number;
}

export interface VirtualGridResult {
  visibleItems: Array<{ photo: Photo; index: number; top: number; left: number; width: number }>;
  totalHeight: number;
  columns: number;
  cardWidth: number;
}

export function useVirtualGrid({
  items,
  containerWidth,
  scrollTop,
  viewportHeight,
  minCardWidth,
  gap,
  rowHeight,
  overscan = 2,
}: VirtualGridOptions): VirtualGridResult {
  return useMemo(() => {
    const columns = Math.max(1, Math.floor((containerWidth + gap) / (minCardWidth + gap)));
    const cardWidth = Math.max(1, (containerWidth - gap * (columns - 1)) / columns);
    const rowCount = Math.ceil(items.length / columns);
    const totalHeight = rowCount * (rowHeight + gap);
    const firstRow = Math.max(0, Math.floor(scrollTop / (rowHeight + gap)) - overscan);
    const lastRow = Math.min(
      rowCount,
      Math.ceil((scrollTop + viewportHeight) / (rowHeight + gap)) + overscan,
    );
    const visibleItems = [];
    for (let row = firstRow; row < lastRow; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const index = row * columns + column;
        const photo = items[index];
        if (!photo) continue;
        visibleItems.push({
          photo,
          index,
          top: row * (rowHeight + gap),
          left: column * (cardWidth + gap),
          width: cardWidth,
        });
      }
    }
    return { visibleItems, totalHeight, columns, cardWidth };
  }, [items, containerWidth, scrollTop, viewportHeight, minCardWidth, gap, rowHeight, overscan]);
}

export function useElementSize<T extends HTMLElement>() {
  const [element, setElement] = useState<T | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const ref = useCallback((node: T | null) => setElement(node), []);

  useEffect(() => {
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(element);
    setSize({ width: element.clientWidth, height: element.clientHeight });
    return () => observer.disconnect();
  }, [element]);

  return { ref, size };
}

export function useScrollPosition<T extends HTMLElement>() {
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const onScroll = useCallback((event: UIEvent<T>) => {
    setScrollTop(event.currentTarget.scrollTop);
    setViewportHeight(event.currentTarget.clientHeight);
  }, []);
  return { scrollTop, viewportHeight, onScroll };
}