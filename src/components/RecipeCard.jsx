import { Link } from "react-router-dom";
import { useFavourites } from "../context/FavouritesContext";

export default function RecipeCard({ recipe }) {
  const { toggleFavourite, isFavourite } = useFavourites();
  const saved = isFavourite(recipe.idMeal);

  return (
    <div className="card">
      <Link to={`/recipes/${recipe.idMeal}`}>
        <img src={recipe.strMealThumb} alt={recipe.strMeal} className="card-img" />
      </Link>
      <div className="card-body">
        <h3>{recipe.strMeal}</h3>
        <p className="meta">
          {recipe.strCategory} • {recipe.strArea}
        </p>
        <div className="card-actions">
          <Link to={`/recipes/${recipe.idMeal}`} className="btn-secondary">
            View Recipe
          </Link>
          <button
            type="button"
            onClick={() => toggleFavourite(recipe)}
            className={saved ? "btn-saved" : "btn-primary"}
          >
            {saved ? "Remove Favourites" : "Save to Favourites"}
          </button>
        </div>
      </div>
    </div>
  );
}