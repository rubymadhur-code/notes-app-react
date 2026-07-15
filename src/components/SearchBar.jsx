import { FaSearch } from "react-icons/fa";

function SearchBar({ openModal }) {
  return (
    <div className="search-bar">
      <FaSearch className="search-icon" />

      <input type="text" placeholder="Search your notes..." />

      <button className="add-btn" onClick={openModal}>
        + New Note
      </button>
    </div>
  );
}

export default SearchBar;
