import MovieCard from "../components/MovieCard";
import { useEffect, useState } from "react";
import "../css/Home.css";
import { searchMovies, getPopularMovies } from "../services/api";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed to fetch the popular movies");
      } finally {
        setLoading(false);
      }
    };

    loadPopularMovies();

    const handleReset = () => {
      setSearchQuery("");
      setLoading(true);
      loadPopularMovies();
    };

    window.addEventListener("resetHome", handleReset);
    return () => window.removeEventListener("resetHome", handleReset);
  }, []);

  async function handleSearch(event) {
    event.preventDefault(); //button automatically calls for auto refresh the page
    if (!searchQuery.trim()) {
      return;
    }

    if (loading) {
      return;
    }

    setLoading(true);
    try {
      const searchResults = await searchMovies(searchQuery);
      setMovies(searchResults);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Failed to search movies");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="Home">
      <form onSubmit={handleSearch} className="serach-form">
        <input
          type="text"
          placeholder="Search for movies..."
          className="search-input"
          value={searchQuery}
          onChange={(event) => {
            setSearchQuery(event.target.value);
          }}
        />
        <button type="submit" className="search-button" onClick={handleSearch}>
          Search
        </button>
      </form>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      )}
    </div>
  );
}
