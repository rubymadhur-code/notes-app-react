function NoteForm({ closeModal }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>Add New Note</h2>

        <input type="text" placeholder="Enter title" />

        <textarea rows="6" placeholder="Write something..."></textarea>

        <select>
          <option>Personal</option>
          <option>Work</option>
          <option>Study</option>
          <option>Ideas</option>
        </select>

        <div className="modal-actions">
          <button className="cancel-btn" onClick={closeModal}>
            Cancel
          </button>

          <button className="save-btn">Save Note</button>
        </div>
      </div>
    </div>
  );
}

export default NoteForm;
