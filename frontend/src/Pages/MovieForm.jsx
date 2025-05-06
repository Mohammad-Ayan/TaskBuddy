import React, { useState } from "react";

const MovieForm = () => {
  const [formData, setFormData] = useState({
    genre: "",
    country: "",
    actor: "",
    otherInfo: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [movies, setMovies] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMovies([]);
  
    // Convert formData.genre and formData.country to arrays (comma-separated input)
    const formattedData = {
      genres: formData.genre ? formData.genre.split(",").map((g) => g.trim()) : [],
      countries: formData.country ? formData.country.split(",").map((c) => c.trim()) : [],
      actor: formData.actor,
      otherInfo: formData.otherInfo,
    };
  
    try {
      const response = await fetch("http://localhost:5000/recommend-movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formattedData), // ✅ Send corrected data format
      });
  
      if (!response.ok) throw new Error("Failed to fetch movies");
  
      const data = await response.json();
  
      if (Array.isArray(data.movies)) {
        setMovies(data.movies);
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Get Movie Recommendations
      </h2>

      <form className="space-y-6" onSubmit={handleSearch}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="genre" className="block text-sm font-medium text-gray-700">
              Genre
            </label>
            <input
              type="text"
              id="genre"
              placeholder="e.g., Action, Comedy"
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              value={formData.genre}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-700">
              Country
            </label>
            <input
              type="text"
              id="country"
              placeholder="e.g., USA, India"
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              value={formData.country}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="actor" className="block text-sm font-medium text-gray-700">
              Actor
            </label>
            <input
              type="text"
              id="actor"
              placeholder="Enter an actor's name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              value={formData.actor}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-md"
          disabled={loading}
        >
          {loading ? "Searching..." : "Get Movies"}
        </button>
      </form>

      {error && <p className="text-red-500 text-center mt-4">{error}</p>}

      {movies.length > 0 && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-semibold">Movie Recommendations:</h3>
          <ul className="mt-2 space-y-2">
            {movies.map((movie, index) => (
              <li key={index} className="border p-2 rounded bg-white shadow">
                <strong>{movie.title}</strong> ({movie.year}) - {movie.genre}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MovieForm;
