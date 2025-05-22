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
        body: JSON.stringify(formattedData),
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
    <div className="min-h-screen bg-gradient-to-b from-[#f2f0ff] to-[#e9e3ff] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-8">
        <div className="mb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-purple-700 flex items-center justify-center gap-2">
            🎬 Movie Recommender
          </h1>
          <p className="text-gray-600 mt-2 text-sm sm:text-base">
            Enter your preferences to get personalized movie suggestions.
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="genre" className="block text-sm font-medium text-gray-700">
                Genre <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="genre"
                placeholder="e.g., Action, Comedy"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-500 text-gray-800"
                value={formData.genre}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                Country (optional)
              </label>
              <input
                type="text"
                id="country"
                placeholder="e.g., USA, India"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-500 text-gray-800"
                value={formData.country}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="actor" className="block text-sm font-medium text-gray-700">
                Actor (optional)
              </label>
              <input
                type="text"
                id="actor"
                placeholder="e.g., Tom Hanks"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-500 text-gray-800"
                value={formData.actor}
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <label htmlFor="otherInfo" className="block text-sm font-medium text-gray-700">
              Other Info (optional)
            </label>
            <textarea
              id="otherInfo"
              placeholder="e.g., Based on true story, family-friendly"
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-500 text-gray-800"
              value={formData.otherInfo}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-lg transition"
              disabled={loading}
            >
              {loading ? "Searching..." : "🎥 Get Recommendations"}
            </button>
            <button
              type="reset"
              onClick={() => setFormData({ genre: "", country: "", actor: "", otherInfo: "" })}
              className="w-full sm:w-auto bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition"
            >
              ❌ Clear
            </button>
          </div>
        </form>

        {error && <p className="text-red-500 text-center mt-4">{error}</p>}

        {movies.length > 0 && (
          <div className="mt-8 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">Recommended Movies:</h3>
            <ul className="mt-3 space-y-3">
              {movies.map((movie, index) => (
                <li key={index} className="bg-white text-gray-800 rounded-lg p-3 shadow">
                  <strong>{movie.title}</strong> ({movie.year}) – {movie.genre}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieForm;
