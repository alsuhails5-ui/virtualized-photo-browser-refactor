export interface Photo {
  id: number;
  title: string;
  author: string;
  category: PhotoCategory;
  width: number;
  height: number;
  imageUrl: string;
  thumbnailUrl: string;
  color: string;
}

export type PhotoCategory = "Nature" | "Architecture" | "People" | "Travel";

export type ViewMode = "grid" | "compact";