
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StackImplementation from "./pages/stackimplementation";
import LinkedListImplementation from "./pages/LinkedListImplementation";
import QueueImplementation from "./pages/QueueImplementation";
import ExplorePage from "./pages/ExplorePage";
import BFSGrid from "./visualization/bfs/grid/bfsgrid";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stack" element={<StackImplementation />} />
        <Route path="/linked-list" element={<LinkedListImplementation />} />
        <Route path="/queue" element={<QueueImplementation />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/grid" element={<BFSGrid/>}/>
      </Routes>
    </BrowserRouter>
  );
}
