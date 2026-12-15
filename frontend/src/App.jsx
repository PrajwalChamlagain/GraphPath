import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import StackImplementation from "./pages/stackimplementation";
import LinkedListImplementation from "./pages/LinkedListImplementation";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stack" element={<StackImplementation />} />
        <Route path="/linked-list" element={<LinkedListImplementation />}/>
      </Routes>
    </BrowserRouter>
  );
}