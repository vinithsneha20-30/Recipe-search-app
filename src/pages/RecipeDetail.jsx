import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { useFavourites } from "../context/FavouritesContext";

export default function RecipeDetail() {
  const { id } = useParams();
  const { toggleFavourite, isFavourite } = useFavourites();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchDetail() {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${encodeURIComponent(
            id
          )}`
        );
        if (isMounted) {
          setRecipe(response.data.meals?.[0] || null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load recipe details.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchDetail();
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="status-box">
        <div className="spinner" />
        <p>Loading recipe details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-box error">
        <p>Error: {error}</p>
        <Link to="/recipes" className="btn-secondary">
          Back to Recipes
        </Link>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="status-box">
        <p>Recipe not found.</p>
        <Link to="/recipes" className="btn-secondary">
          Back to Recipes
        </Link>
      </div>
    );
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = recipe[`strIngredient${i}`];
    const measure = recipe[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${measure ? measure.trim() : ""} ${ingredient.trim()}`.trim());
    }
  }

  const saved = isFavourite(recipe.idMeal);

  return (
    <article className="page detail">
      <Link to="/recipes" className="back-link">
        ← Back to Recipes
      </Link>

      <div className="detail-header">
        <img src={recipe.strMealThumb} alt={recipe.strMeal} className="detail-img" />
        <div>
          <h2>{recipe.strMeal}</h2>
          <p className="meta">
            Category: {recipe.strCategory} | Cuisine: {recipe.strArea}
          </p>
          <button
            type="button"
            onClick={() => toggleFavourite(recipe)}
            className={saved ? "btn-saved" : "btn-primary"}
          >
            {saved ? "Saved in Favourites ✓" : "Saved in Favourites"}
          </button>
        </div>
      </div>

      <h3>Ingredients</h3>
      <ul className="ingredients-list">
        {ingredients.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>

      <h3>Instructions</h3>
      <p className="instructions">{recipe.strInstructions}</p>
    </article>
  );
}