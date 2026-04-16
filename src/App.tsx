import "./App.css";
import NoteList from "./components/notelist";
import Addnote from "./components/addnote";
import { useEffect, useState } from "react";

interface Note {
  id?: number;
  title?: string;
  content?: string;
}

function App() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem("notes");
    return saved !== null ? JSON.parse(saved) : [];
  });

  const addNote = (note: any) => {
    setNotes([...notes, { ...note, id: Date.now() }]);
  };
  const deleteNote = (id: number) => {
    setNotes(notes.filter((note: any) => note.id !== id));
  };
  const editNote = (id: number, updatedNote: any) => {
    setNotes(
      notes.map((note: any) =>
        note.id === id ? { ...note, ...updatedNote } : note,
      ),
    );
  };
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, []);
  console.log(notes);
  return (
    <div className="App">
      <NoteList notes={notes} deleteNote={deleteNote} editNote={editNote} />
      <Addnote addNote={addNote} />
    </div>
  );
}

export default App;
