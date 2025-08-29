import { BrowserRouter, Routes, Route } from "react-router-dom";
import RecipeHome from './pages/RecipeHome.jsx';
import CookingTips from './pages/CookingTips.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RecipeHome />} path="/" />
        <Route element={<CookingTips />} path="/tips" />
      </Routes>
    </BrowserRouter>
  )
}