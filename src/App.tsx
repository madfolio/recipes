import { HashRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import RecipeDetail from "./pages/RecipeDetail";
import AddRecipe from "./pages/AddRecipe";

export default function App() {
  return (
    <HashRouter>
      <header className="site-header">
        <Link to="/" className="brand">Our kitchen<span> / RECIPE BOOK</span></Link>
        <nav className="site-nav"><Link to="/">Meal plan &amp; recipes</Link><Link to="/add">Add recipe</Link></nav>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipe/:id" element={<RecipeDetail />} />
        <Route path="/add" element={<AddRecipe />} />
        <Route path="*" element={<main className="page"><h1>Page not found</h1><Link to="/">Back to recipes</Link></main>} />
      </Routes>
      <footer className="site-footer">Our kitchen · A collection to cook from, not just to look at.</footer>
    </HashRouter>
  );
}
