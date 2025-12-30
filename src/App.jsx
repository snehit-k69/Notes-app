import { useState, useEffect } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) setNotes(JSON.parse(savedNotes));
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!title || !content) return;
    setNotes([
      {
        id: Date.now(),
        title,
        content,
        date: new Date().toLocaleDateString()
      },
      ...notes
    ]);
    setTitle("");
    setContent("");
  };

  const startEdit = (note) => {
    setEditId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const saveEdit = (id) => {
    setNotes(
      notes.map(note =>
        note.id === id
          ? { ...note, title: editTitle, content: editContent }
          : note
      )
    );
    setEditId(null);
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
    <div className="notes-card">
      <h1>Notes App</h1>

      <input
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Write your note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={addNote}>Add Note</button>

      {filteredNotes.map(note => (
        <div key={note.id} className="note-item" style={{ border: "1px solid #ccc", marginTop: "15px", padding: "10px" }}>
          {editId === note.id ? (
            <>
              <input value={editTitle} onChange={(e) => setEditTitle(e.target.value)} />
              <textarea value={editContent} onChange={(e) => setEditContent(e.target.value)} />
              <button onClick={() => saveEdit(note.id)}>Save</button>
            </>
          ) : (
            <>
              <h3>{note.title}</h3>
              <p>{note.content}</p>
              <small>{note.date}</small><br />
              <button onClick={() => startEdit(note)}>Edit</button>
            </>
          )}
          <button onClick={() => deleteNote(note.id)}>Delete</button>
        </div>
      ))}
    </div>
    </div>
  );
}

export default App;
