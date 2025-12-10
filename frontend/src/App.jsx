import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home.jsx";
import StoryForm from "./components/StoryForm.jsx";
import Stories from "./components/Stories.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/generate/:type/:childName/:age/:language" element={<StoryForm />} />
        <Route path="/stories/:childName" element={<Stories />} />
      </Routes>
    </BrowserRouter>
  );
}
