import { FaRegStickyNote } from "react-icons/fa";

function EmptyState() {
  return (
    <div className="empty-state">

      <FaRegStickyNote className="empty-icon"/>

      <h2>No Notes Yet</h2>

      <p>
        Start by creating your first note.
      </p>

    </div>
  );
}

export default EmptyState;