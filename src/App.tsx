import { HashRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import RecipeDetail from "./pages/RecipeDetail";

export default function App() {
  return (
    <HashRouter>
      <header className="site-header">
        <Link to="/" className="brand">Our kitchen<span> / RECIPE BOOK</span></Link>
        <nav><Link to="/">Recipes &amp; meal plan</Link></nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="*" element={<main className="page"><h1>Page not found</h1><Link to="/">Back to recipes</Link></main>} />
      </Routes>
      <footer className="site-footer">Our kitchen · A collection to cook from, not just to look at.</footer>
    </HashRouter>
  );
}
