
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StackImplementation from "./pages/stackimplementation";
import LinkedListImplementation from "./pages/LinkedListImplementation";
import QueueImplementation from "./pages/QueueImplementation";
import ExplorePage from "./pages/ExplorePage";
import BFSGrid from "./visualization/bfs/grid/bfsgrid";
//import DFSGrid from "./visualization/dfs/grid/dfsgrid";
import DFSVisualizer from "./visualization/dfs/graph/dfsvisualizer";
import BFSVisualizer from "./visualization/bfs/graph/bfsvistualizer";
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
        {/*<Route path="/dfs-grid" element={<DFSGrid />} />*/}
        <Route path="/dfs" element={<DFSVisualizer />} />
        <Route path="/bfsGraph" element = {<BFSVisualizer/>}/>
      </Routes>
    </BrowserRouter>
  );
}
