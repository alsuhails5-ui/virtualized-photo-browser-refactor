import { useMemo } from "react";
import type { Photo } from "../../types/photo";
import { useElementSize, useScrollPosition, useVirtualGrid } from "../../hooks/useVirtualGrid";
import PhotoCard from "./PhotoCard";

interface VirtualizedGalleryProps {
  photos: Photo[];
  onOpen: (photo: Photo) => void;
}

const GAP = 16;
const ROW_HEIGHT = 248;

export default function VirtualizedGallery({ photos, onOpen }: VirtualizedGalleryProps) {
  const { ref, size } = useElementSize<HTMLDivElement>();
  const { scrollTop, viewportHeight, onScroll } = useScrollPosition<HTMLDivElement>();
  const layout = useVirtualGrid({
    items: photos,
    containerWidth: size.width,
    scrollTop,
    viewportHeight: viewportHeight || size.height,
    minCardWidth: 230,
    gap: GAP,
    rowHeight: ROW_HEIGHT,
    overscan: 2,
  });

  const cards = useMemo(
    () =>
      layout.visibleItems.map(({ photo, index, top, left, width }) => (
        <div className="virtual-card-position" key={photo.id} style={{ top, left, width }}>
          <PhotoCard
            photo={photo}
            width={width}
            height={ROW_HEIGHT}
            onOpen={() => onOpen(photos[index])}
          />
        </div>
      )),
    [layout.visibleItems, onOpen, photos],
  );

  return (
    <div className="gallery-scroll" ref={ref} onScroll={onScroll}>
      {photos.length === 0 ? (
        <div className="empty-state"><span>⌕</span><h3>No photos found</h3><p>Try another search or category.</p></div>
      ) : (
        <div className="virtual-canvas" style={{ height: layout.totalHeight }}>
          {cards}
        </div>
      )}
    </div>
  );
}