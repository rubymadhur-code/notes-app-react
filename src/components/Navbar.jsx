import { FaRegStickyNote } from "react-icons/fa";

function Navbar() {
  return (
    <header className="navbar">
      <div className="logo">
        <FaRegStickyNote />
        <h2>Notes App</h2>
      </div>
    </header>
  );
}

export default Navbar;
