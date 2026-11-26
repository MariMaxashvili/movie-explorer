import { NavLink } from "react-router-dom";
import { SearchBar } from "./SearchBar";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-3.5 py-1.5 text-md font-medium transition-colors ${
    isActive
      ? "bg-accent-soft text-accent"
      : "text-white hover:bg-surface hover:text-white"
  }`;

function Navbar() {
  return (
    <header className="sticky top-0 z-50 h-18 border-b border-border/50 bg-bg/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-full max-w-7xl items-center gap-3 px-4 sm:px-6">
        <NavLink to="/" className="flex shrink-0 items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-base shadow-lg shadow-accent/30">
            🎬
          </span>
          <span className="hidden text-base font-bold sm:block">
            Movie<span className="text-accent">Explorer</span>
          </span>
        </NavLink>

        <div className="ml-2 hidden max-w-xs flex-1 md:block">
          <SearchBar />
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/watchlist" className={linkClass}>
            WatchList
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Favorites
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
