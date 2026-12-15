import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StackImplementation from "./pages/stackimplementation";
import Bfsvistualizer from "./visualization/bfs/bfsVistualizer";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stack" element={<StackImplementation />} />
        <Route path="/bfs" element={<Bfsvistualizer />} />
      </Routes>
    </BrowserRouter>
  );
}