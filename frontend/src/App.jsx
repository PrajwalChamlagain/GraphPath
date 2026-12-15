
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StackImplementation from "./pages/stackimplementation";
import LinkedListImplementation from "./pages/LinkedListImplementation";
import ExplorePage from "./pages/ExplorePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/stack" element={<StackImplementation />} />
      <Route path="/linked-list" element={<LinkedListImplementation />} />
      <Route path="/explore" element={<ExplorePage />} />
    </Routes>
  );
}
