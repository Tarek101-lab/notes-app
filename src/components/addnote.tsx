import { useState } from "react";

function Addnote({ addNote }: any) {
  const [content, setContent] = useState("");
  const [priority, setPriority] = useState(1);
  const [category, setCategory] = useState("");

  const handleAddNote = () => {
    addNote({ content, priority, category });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
  };

  const handlePriorityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPriority(Number(e.target.value));
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategory(e.target.value);
  };
  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!content) return; 
  handleAddNote();
  setContent("");
  setPriority(1);
  setCategory("");
};

  return (
    <div className="addnote">
      <label htmlFor="content">Content:</label>
      <textarea id="content" value={content} onChange={handleContentChange} />
      <div className="addnote1">
        <label htmlFor="priority">Priority:</label>
        <div className="priority-group">
          {[1, 2, 3, 4, 5].map((p) => (
            <div key={p} className="priority">
              <input
                type="radio"
                name="priority"
                value={p}
                checked={priority === p}
                onChange={handlePriorityChange}
              />
              <label htmlFor={`priority-${p}`}>Priority {p}</label>
            </div>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="category">Category:</label>
        <select
          name="category"
          id="category"
          value={category}
          onChange={handleCategoryChange}
        >
          <option value="">Select a category</option>
          <option value="personal">Personal</option>
          <option value="work">Work</option>
          <option value="shopping">Shopping</option>
        </select>
      </div>
      <button type="submit" onClick={handleSubmit} id="add-button">
        Add Note
      </button>
    </div>
  );
}

export default Addnote;
