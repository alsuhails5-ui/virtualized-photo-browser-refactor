import type { Photo, PhotoCategory } from "../types/photo";

const subjects = [
  ["Misty mountain morning", "Nature", "Mira Chen", "0f0f0f"],
  ["Quiet coastal road", "Travel", "Noah Williams", "263c48"],
  ["Geometry in concrete", "Architecture", "Ava Patel", "45413b"],
  ["Golden hour portrait", "People", "Leo Martin", "8b6347"],
  ["Wildflower field", "Nature", "Sofia Garcia", "53674c"],
  ["Old town details", "Travel", "Ethan Brooks", "776b5b"],
  ["Modernist lines", "Architecture", "Mina Park", "777b80"],
  ["A moment in motion", "People", "Oliver James", "69554b"],
  ["Forest after rain", "Nature", "Amara Okafor", "354e40"],
  ["Blue city hour", "Architecture", "Kai Nakamura", "364c65"],
  ["Desert crossing", "Travel", "Isla Morgan", "a77b51"],
  ["Sunday conversation", "People", "Theo Laurent", "8b7769"],
] as const;

const categories: PhotoCategory[] = ["Nature", "Architecture", "People", "Travel"];

export const photos: Photo[] = Array.from({ length: 240 }, (_, index) => {
  const item = subjects[index % subjects.length];
  const id = index + 1;
  const seed = id + 30;
  const category = item[1] as PhotoCategory;
  return {
    id,
    title: `${item[0]} ${String(id).padStart(3, "0")}`,
    category: categories.includes(category) ? category : "Nature",
    author: item[2],
    width: 1200,
    height: 900,
    color: `#${item[3]}`,
    imageUrl: `https://picsum.photos/seed/frame-large-${seed}/1400/1050`,
    thumbnailUrl: `https://picsum.photos/seed/frame-thumb-${seed}/520/390`,
  };
});