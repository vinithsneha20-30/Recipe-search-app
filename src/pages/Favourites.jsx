import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";
import RecipeCard from "../components/RecipeCard";

export default function Favourites() {
  const { favourites } = useFavourites();

  return (
    <section className="page">
      <h2>Your Favourites</h2>

      {favourites.length === 0 ? (
        <div className="status-box">
          <p>No favourite recipes saved yet.</p>
          <Link to="/recipes" className="btn-primary">
            Explore Recipes
          </Link>
        </div>
      ) : (
        <div className="grid">
          {favourites.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      )}
    </section>
  );
}