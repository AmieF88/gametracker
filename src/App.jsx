import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddGamePage from "./pages/AddGamePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/add" element={<AddGamePage />} />
    </Routes>
  );
}