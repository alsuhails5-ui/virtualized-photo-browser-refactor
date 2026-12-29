import { useCallback, useMemo, useState } from "react";
import { ArrowDownWideNarrow, Grid2X2, LayoutGrid } from "lucide-react";
import TopBar from "../components/layout/TopBar";
import CategoryTabs from "../components/gallery/CategoryTabs";
import VirtualizedGallery from "../components/gallery/VirtualizedGallery";
import PhotoViewer from "../components/viewer/PhotoViewer";
import { photos } from "../data/photos";
import type { Photo, PhotoCategory, ViewMode } from "../types/photo";

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<PhotoCategory | "All">("All");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const filteredPhotos = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return photos.filter((photo) => {
      const matchesCategory = category === "All" || photo.category === category;
      const matchesQuery =
        !normalizedQuery ||
        `${photo.title} ${photo.author} ${photo.category}`.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const selectedIndex = selectedPhoto
    ? filteredPhotos.findIndex((photo) => photo.id === selectedPhoto.id)
    : -1;

  const closeViewer = useCallback(() => setSelectedPhoto(null), []);
  const navigateViewer = useCallback(
    (direction: -1 | 1) => {
      if (selectedIndex < 0 || filteredPhotos.length === 0) return;
      const nextIndex = (selectedIndex + direction + filteredPhotos.length) % filteredPhotos.length;
      setSelectedPhoto(filteredPhotos[nextIndex]);
    },
    [filteredPhotos, selectedIndex],
  );

  return (
    <main className="app-shell">
      <TopBar query={query} onQueryChange={setQuery} photoCount={filteredPhotos.length} />
      <section className="gallery-heading">
        <div>
          <span className="eyebrow">YOUR CREATIVE ARCHIVE</span>
          <h1>Explore your <em>moments.</em></h1>
          <p>A little collection of places, people, and everything in between.</p>
        </div>
        <div className="gallery-controls">
          <button className="sort-button" type="button"><ArrowDownWideNarrow size={16} /> Recently added</button>
          <div className="view-toggle" aria-label="View mode">
            <button className={viewMode === "grid" ? "selected" : ""} onClick={() => setViewMode("grid")} aria-label="Large grid" type="button"><LayoutGrid size={17} /></button>
            <button className={viewMode === "compact" ? "selected" : ""} onClick={() => setViewMode("compact")} aria-label="Compact grid" type="button"><Grid2X2 size={17} /></button>
          </div>
        </div>
      </section>
      <div className="gallery-toolbar">
        <CategoryTabs active={category} onChange={setCategory} />
        <span className="result-count">{filteredPhotos.length} RESULTS</span>
      </div>
      <div className={viewMode === "compact" ? "gallery-area compact" : "gallery-area"}>
        <VirtualizedGallery photos={filteredPhotos} onOpen={setSelectedPhoto} />
      </div>
      <footer className="app-footer"><span>FRAME / PHOTO LIBRARY</span><span>BUILT FOR THE MOMENTS THAT MATTER</span></footer>
      {selectedPhoto && selectedIndex >= 0 && (
        <PhotoViewer
          photo={selectedPhoto}
          index={selectedIndex}
          total={filteredPhotos.length}
          onClose={closeViewer}
          onNavigate={navigateViewer}
        />
      )}
    </main>
  );
}