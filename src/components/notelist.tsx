import { useState } from "react";
import Note from "./note";

function NoteList({ notes, deleteNote, editNote }: any) {
  const [filter, setFilter] = useState("all");
  const sortedNotes = [...notes].sort(
    (a, b) => Number(a.priority) - Number(b.priority),
  );
  

  const filteredNotes =
    filter === "all"
      ? sortedNotes
      : sortedNotes.filter((note: any) => note.category === filter);

  return (
    <div className="note-container">
      <div className="filter-buttons">
        <button onClick={() => setFilter("all")} id="filter-all">
          all
        </button>
        <button onClick={() => setFilter("personal")} id="filter-personal">
          personal
        </button>
        <button onClick={() => setFilter("work")} id="filter-work">
          work
        </button>
        <button onClick={() => setFilter("shopping")} id="filter-shopping">
          shopping
        </button>
      </div>
      <div className="note-list">
        {filteredNotes.map((note: any) => (
        <Note
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          editNote={editNote}
        />
      ))}
      </div>
    </div>
  );
}

export default NoteList;
