import { useParams, useNavigate } from "react-router-dom";
import { notes } from "../data";

function NoteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const note = notes.find((n) => n.id === id);

  if (!note) {
    return <h2>Note not found</h2>;
  }

  return (
    <div className="card">
      <h2>{note.title}</h2>
      <p>{note.content}</p>
      <p><strong>Date:</strong> {note.date}</p>

      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default NoteDetails;