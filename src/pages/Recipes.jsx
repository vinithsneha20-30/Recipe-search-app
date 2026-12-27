import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useRecipes } from "../hooks/useRecipes";
import RecipeCard from "../components/RecipeCard";

export default function Recipes() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get("q") || "chicken";

  const [inputValue, setInputValue] = useState(initialQuery);
  const [activeQuery, setActiveQuery] = useState(initialQuery);

  useEffect(() => {
    const urlQuery = searchParams.get("q") || "chicken";
    setInputValue(urlQuery);
    setActiveQuery(urlQuery);
  }, [searchParams]);

  const { data: recipes, loading, error } = useRecipes(activeQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    setActiveQuery(trimmed);
    setSearchParams({ q: trimmed });
  };

  return (
    <section className="page">
      <h2>Recipes</h2>

      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search recipes (e.g., pasta, cake, beef)..."
          aria-label="Search recipes"
        />
        <button type="submit" className="btn-primary">
          Search
        </button>
      </form>

      {loading && (
        <div className="status-box" role="status">
          <div className="spinner" />
          <p>Loading recipes...</p>
        </div>
      )}

      {error && (
        <div className="status-box error">
          <p>Error: {error}</p>
        </div>
      )}

      {!loading && !error && recipes.length === 0 && (
        <p className="status-box">No recipes found for "{activeQuery}".</p>
      )}

      {!loading && !error && recipes.length > 0 && (
        <div className="grid">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.idMeal} recipe={recipe} />
          ))}
        </div>
      )}
    </section>
  );
}