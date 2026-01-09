import { useState, useEffect } from "react";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";

function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // Loader simulation (allowed useEffect)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const addNote = (note) => {
    setNotes((prevNotes) => [...prevNotes, note]);
  };

  const deleteNote = (id) => {
    setNotes((prevNotes) =>
      prevNotes.filter((note) => note.id !== id)
    );
  };

  return (
    <div className="app">
      <h1>Notes App</h1>

      <NoteForm onAddNote={addNote} />

      <NoteList
        notes={notes}
        loading={loading}
        onDeleteNote={deleteNote}
      />
    </div>
  );

}

export default App;

