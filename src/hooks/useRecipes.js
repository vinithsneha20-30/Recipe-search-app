import { useEffect, useState } from "react";
import axios from "axios";

export function useRecipes(query = "chicken") {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchRecipes() {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(
            query
          )}`
        );

        if (isMounted) {
          setData(response.data.meals || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to fetch recipes.");
          setData([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchRecipes();

    return () => {
      isMounted = false;
    };
  }, [query]);

  return { data, loading, error };
}