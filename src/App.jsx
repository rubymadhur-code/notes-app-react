import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import EmptyState from "./components/EmptyState";
import NoteForm from "./components/NoteForm";

function App() {
  // Store all notes
  const [notes, setNotes] = useState([]);

  // Control modal
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <Navbar />

      <div className="app">
        <SearchBar openModal={() => setShowModal(true)} />

        {notes.length === 0 ? (
          <EmptyState />
        ) : (
          <h2>Notes will appear here...</h2>
        )}

        {showModal && <NoteForm closeModal={() => setShowModal(false)} />}
      </div>
    </>
  );
}

export default App;
