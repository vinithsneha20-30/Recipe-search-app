import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

export default function Footer() {
  const { favourites } = useFavourites();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <h3>RecipeFinder</h3>
          <p>
            Explore recipes, view ingredients and step-by-step instructions, and
            keep your favourite meals in one place.
          </p>
        </div>

        <div className="footer-links">
          <h4>Navigation</h4>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/recipes">Recipes</Link>
            </li>
            <li>
              <Link to="/favourites">Favourites ({favourites.length})</Link>
            </li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Quick Searches</h4>
          <ul>
            <li>
              <Link to="/recipes?q=chicken">Chicken</Link>
            </li>
            <li>
              <Link to="/recipes?q=pasta">Pasta</Link>
            </li>
            <li>
              <Link to="/recipes?q=dessert">Dessert</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} RecipeFinder. Powered by TheMealDB API.</p>
      </div>
    </footer>
  );
}