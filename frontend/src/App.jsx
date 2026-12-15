
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StackImplementation from "./pages/stackimplementation";
import LinkedListImplementation from "./pages/LinkedListImplementation";
import QueueImplementation from "./pages/QueueImplementation";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stack" element={<StackImplementation />} />
        <Route path="/linked-list" element={<LinkedListImplementation />}/>
        <Route path="/queue" element={<QueueImplementation/>}></Route>
      </Routes>
    </BrowserRouter>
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
