import { Search } from "lucide-react";

const NavbarSearch = ({ isMobile, searchVal, onChange }) => (
  <div className="navbar-search-wrap">
    <Search size={16} className="navbar-search-icon" />
    <input
      className="navbar-search-input"
      type="text"
      placeholder={isMobile ? "Search..." : "Search problems, topics, or sheets..."}
      value={searchVal}
      onChange={(e) => onChange(e.target.value)}
    />
    <kbd className="navbar-kbd">Ctrl + K</kbd>
  </div>
);

export default NavbarSearch;
