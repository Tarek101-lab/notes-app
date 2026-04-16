import { useState } from "react";

function Note({ note, deleteNote, editNote }: any) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(note.content);
  const [editedPriority, setEditedPriority] = useState(note.priority);
  const [editedCategory, setEditedCategory] = useState(note.category);
  const handleEdit = () => {
    editNote(note.id, {
      content: editedContent,
      priority: editedPriority,
      category: editedCategory,
    });
    setIsEditing(false);
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEditedContent(e.target.value);
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditedPriority(parseInt(e.target.value));
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setEditedCategory(e.target.value);
  };

  return (
    <div className={`note ${note.category}`}>
      <img src="/profile.jpg" alt="Profile" />
      <p>
        {isEditing ? (
          <textarea value={editedContent} onChange={handleContentChange} />
        ) : (
          note.content
        )}
      </p>
      <p>
        Priority:{" "}
        {isEditing ? (
          <input
            type="number"
            value={editedPriority}
            onChange={handlePriorityChange}
          />
        ) : (
          note.priority
        )}
      </p>
      <p>
        Category:{" "}
        {isEditing ? (
          <select value={editedCategory} onChange={handleCategoryChange}>
            <option value="">Select a category</option>
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="shopping">Shopping</option>
          </select>
        ) : (
          note.category
        )}
      </p>
      <div className="buttons">
        {!isEditing ? (
          <button id="edit-button" onClick={() => setIsEditing(true)}>
            edit
          </button>
        ) : (
          <>
            <button id="edit-button" onClick={() => setIsEditing(false)}>
              cancel
            </button>

            <button id="confirm-button" onClick={handleEdit}>
              confirm
            </button>
          </>
        )}
        <button id="delete-button" onClick={() => deleteNote(note.id)}>
          delete
        </button>
      </div>
    </div>
  );
}

export default Note;
