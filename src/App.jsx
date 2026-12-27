import { BrowserRouter, Route, Routes } from "react-router-dom";
import { FavouritesProvider } from "./context/FavouritesContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import RecipeDetail from "./pages/RecipeDetail";
import Favourites from "./pages/Favourites";

export default function App() {
  return (
    <FavouritesProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />
          <main className="container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/recipes" element={<Recipes />} />
              <Route path="/recipes/:id" element={<RecipeDetail />} />
              <Route path="/favourites" element={<Favourites />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </FavouritesProvider>
  );
}