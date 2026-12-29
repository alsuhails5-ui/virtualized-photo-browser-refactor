import { Aperture, Command, Search, SlidersHorizontal } from "lucide-react";

interface TopBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  photoCount: number;
}

export default function TopBar({ query, onQueryChange, photoCount }: TopBarProps) {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Frame home">
        <span className="brand-mark"><Aperture size={21} /></span>
        <span>frame<span className="brand-period">.</span></span>
      </a>
      <div className="search-wrap">
        <Search size={17} />
        <input
          aria-label="Search photos"
          placeholder="Search photos, places, people..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
        <kbd><Command size={11} /> K</kbd>
      </div>
      <div className="topbar-meta"><SlidersHorizontal size={16} /><span>{photoCount} photos</span></div>
      <div className="avatar" aria-label="Your profile">AS</div>
    </header>
  );
}