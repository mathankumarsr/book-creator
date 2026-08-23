import { Routes, Route } from "react-router-dom";
import Editor from "./pages/Editor";
import Reader from "./pages/Reader";
import Home from "./pages/Home";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/editor" element={<Editor />} />
      <Route path="/reader" element={<Reader />} />
    </Routes>
  );
}

export default App;
