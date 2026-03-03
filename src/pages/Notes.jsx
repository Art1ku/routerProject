import { Link } from "react-router-dom";
import { notes } from "../data";

function Notes() {
  return (
    <div>
      <h2>All Notes</h2>

      {notes.map((note) => (
        <div className="card" key={note.id}>
          <Link
            className="note-link"
            to={`/notes/${note.id}`}
          >
            {note.title}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Notes;