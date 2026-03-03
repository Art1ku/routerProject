import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Notes from "./pages/Notes";
import NoteDetails from "./pages/NoteDetails";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import "./index.css";

function App() {
  const location = useLocation();

  return (
    <div className="app">
      <nav className="nav">
        <Link
          to="/"
          className={location.pathname === "/" ? "active" : ""}
        >
          Home
        </Link>

        <Link
          to="/notes"
          className={location.pathname.startsWith("/notes") ? "active" : ""}
        >
          Notes
        </Link>

        <Link
          to="/about"
          className={location.pathname === "/about" ? "active" : ""}
        >
          About
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/notes/:id" element={<NoteDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;