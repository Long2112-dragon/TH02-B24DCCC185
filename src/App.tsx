import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import Bai1 from "./components/Bai1";
import Bai2 from "./components/Bai2";
import Bai3 from "./components/Bai3";

function App() {
  return (
    <Router>
      <div className="app-container">
        <h1>📘 Bộ Bài Tập React Axios + Router</h1>
        <nav className="nav">
          <Link to="/">Bài 1</Link>
          <Link to="/bai2">Bài 2</Link>
          <Link to="/bai3">Bài 3</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Bai1 />} />
          <Route path="/bai2/*" element={<Bai2 />} />
          <Route path="/bai3" element={<Bai3 />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
