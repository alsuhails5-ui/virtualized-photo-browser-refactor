import { useEffect } from "react";
import { ArrowLeft, ArrowRight, Download, Heart, X } from "lucide-react";
import type { Photo } from "../../types/photo";

interface PhotoViewerProps {
  photo: Photo;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (direction: -1 | 1) => void;
}

export default function PhotoViewer({ photo, index, total, onClose, onNavigate }: PhotoViewerProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onNavigate(-1);
      if (event.key === "ArrowRight") onNavigate(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose, onNavigate]);

  return (
    <div className="viewer-backdrop" role="dialog" aria-modal="true" aria-label="Photo viewer" onMouseDown={onClose}>
      <div className="viewer" onMouseDown={(event) => event.stopPropagation()}>
        <header className="viewer-header">
          <div className="viewer-brand"><span className="brand-mark"><span>f.</span></span><span>PHOTO DETAILS</span></div>
          <span className="viewer-counter">{index + 1} / {total}</span>
          <div className="viewer-tools">
            <a className="viewer-tool" href={photo.imageUrl} download={`frame-${photo.id}.jpg`} aria-label="Download photo"><Download size={18} /></a>
            <button className="viewer-tool" type="button" aria-label="Close viewer" onClick={onClose}><X size={20} /></button>
          </div>
        </header>
        <div className="viewer-image-stage">
          <button className="viewer-arrow previous" type="button" aria-label="Previous photo" onClick={() => onNavigate(-1)}><ArrowLeft /></button>
          <img className="viewer-image" src={photo.imageUrl} alt={photo.title} />
          <button className="viewer-arrow next" type="button" aria-label="Next photo" onClick={() => onNavigate(1)}><ArrowRight /></button>
        </div>
        <footer className="viewer-footer">
          <div><span className="eyebrow">{photo.category}</span><h2>{photo.title}</h2><p>Photographed by {photo.author}</p></div>
          <button className="viewer-like" type="button"><Heart size={17} /> Save to favourites</button>
        </footer>
      </div>
    </div>
  );
}