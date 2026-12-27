import { NavLink } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

export default function Navbar() {
  const { favourites } = useFavourites();

  return (
    <nav className="navbar">
      <div className="brand">RecipeFinder</div>
      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>
        <NavLink
          to="/recipes"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Recipes
        </NavLink>
        <NavLink
          to="/favourites"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Favourites ({favourites.length})
        </NavLink>
      </div>
    </nav>
  );
}