import { Heart, Maximize2 } from "lucide-react";
import { useState } from "react";
import type { Photo } from "../../types/photo";

interface PhotoCardProps {
  photo: Photo;
  width: number;
  height: number;
  onOpen: () => void;
}

export default function PhotoCard({ photo, width, height, onOpen }: PhotoCardProps) {
  const [liked, setLiked] = useState(false);
  return (
    <button
      className="photo-card"
      style={{ width, height, top: 0, left: 0 }}
      onClick={onOpen}
      type="button"
      aria-label={`Open ${photo.title} by ${photo.author}`}
    >
      <img src={photo.thumbnailUrl} alt={photo.title} loading="lazy" />
      <span className="photo-shade" />
      <span className="photo-card-actions">
        <span
          className={liked ? "icon-action liked" : "icon-action"}
          role="button"
          tabIndex={0}
          aria-label={liked ? "Unlike photo" : "Like photo"}
          onClick={(event) => {
            event.stopPropagation();
            setLiked((value) => !value);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.stopPropagation();
              setLiked((value) => !value);
            }
          }}
        >
          <Heart size={16} fill={liked ? "currentColor" : "none"} />
        </span>
        <span className="icon-action"><Maximize2 size={15} /></span>
      </span>
      <span className="photo-card-caption">
        <strong>{photo.title}</strong>
        <small>{photo.author}</small>
      </span>
    </button>
  );
}