import type { PhotoCategory } from "../../types/photo";

interface CategoryTabsProps {
  active: PhotoCategory | "All";
  onChange: (category: PhotoCategory | "All") => void;
}

const categories: Array<PhotoCategory | "All"> = ["All", "Nature", "Architecture", "People", "Travel"];

export default function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <nav className="category-tabs" aria-label="Photo categories">
      {categories.map((category) => (
        <button
          className={active === category ? "category-tab active" : "category-tab"}
          key={category}
          onClick={() => onChange(category)}
          type="button"
        >
          {category}
        </button>
      ))}
    </nav>
  );
}