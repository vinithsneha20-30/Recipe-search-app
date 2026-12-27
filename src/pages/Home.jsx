
import HeroSection from "../components/HeroSection";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";


 
export default function Home() {
  const [heroQuery, setHeroQuery] = useState("");
  const navigate = useNavigate();

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    const trimmed = heroQuery.trim();
    if (!trimmed) {
      navigate("/recipes");
      return;
    }
    navigate(`/recipes?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <section className="page home hero-section">
      <div className="hero-content">
        <h1>Discover Delicious Recipes</h1>
        <p>
          Search meals by ingredient or dish name, view step-by-step
          instructions, and save your favourites across pages.
        </p>

        <form onSubmit={handleHeroSubmit} className="hero-search-form">
          <input
            type="text"
            value={heroQuery}
            onChange={(e) => setHeroQuery(e.target.value)}
            placeholder="Search by recipe or ingredient (e.g., pasta, cake)..."
            aria-label="Hero search recipes"
          />
          <button type="submit" className="btn-primary">
            Search
          </button>
        </form>

        <div className="hero-actions">
          <Link to="/recipes" className="btn-secondary">
            Browse All Recipes
          </Link>
        </div>
      </div>
    </section>
  );
}