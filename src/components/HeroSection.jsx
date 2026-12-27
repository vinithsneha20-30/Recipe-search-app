import { useState } from "react";
import "./HeroSection.css";

function HeroSection({ onSearch, onExplore }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearch?.(trimmed);
  };

  return (
    <section className="hero" aria-label="Featured Recipes">
      <div className="hero-content">
        <span className="hero-badge">Fresh &amp; Simple Kitchen Ideas</span>
        <h1>Cook Something Delicious Today</h1>
        <p>
          Search by dish or ingredient, discover quick everyday meals, and keep
          your favorite recipes in one place.
        </p>

        <form className="hero-search" onSubmit={handleSubmit}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes (e.g., pasta, paneer, soup)..."
            aria-label="Search recipes"
          />
          <button type="submit" className="btn-primary">
            Search
          </button>
        </form>

        <div className="hero-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onExplore}
          >
            Browse All Recipes
          </button>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;