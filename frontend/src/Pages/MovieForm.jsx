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
      genres: formData.genre
        ? formData.genre.split(",").map((g) => g.trim())
        : [],
      countries: formData.country
        ? formData.country.split(",").map((c) => c.trim())
        : [],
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
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-center text-purple-700 mb-12">
        🎬 AI Movie Recommender
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* LEFT: INPUT (NO SCROLL) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Your Preferences
          </h2>

          <form onSubmit={handleSearch} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Genre <span className="text-red-500">*</span>
              </label>
              <input
                id="genre"
                value={formData.genre}
                onChange={handleChange}
                placeholder="Action, Comedy, Thriller"
                required
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Country (optional)
              </label>
              <input
                id="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="USA, India, Korea"
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Actor (optional)
              </label>
              <input
                id="actor"
                value={formData.actor}
                onChange={handleChange}
                placeholder="Tom Hanks, SRK"
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Additional Preferences
              </label>
              <textarea
                id="otherInfo"
                value={formData.otherInfo}
                onChange={handleChange}
                rows="3"
                placeholder="Family-friendly, based on true story, etc."
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300 resize-none
                  focus:ring-2 focus:ring-purple-500 focus:outline-none"
              />
            </div>

            <div className="flex gap-4 pt-3">
              <button
  type="submit"
  disabled={loading}
  className="
    flex-1
    bg-purple-600 hover:bg-purple-700
    text-white font-semibold
    text-sm sm:text-base
    px-4 sm:px-6
    py-2.5 sm:py-3
    rounded-xl
    shadow
    transition
    active:scale-95
    disabled:opacity-60
    whitespace-nowrap
  "
>
  {loading ? "Searching…" : "Get Recommendations"}
</button>


              <button
                type="button"
                onClick={() =>
                  setFormData({
                    genre: "",
                    country: "",
                    actor: "",
                    otherInfo: "",
                  })
                }
                className="flex-1 bg-gray-100 hover:bg-gray-200
                  text-gray-700 font-medium py-3 rounded-xl transition"
              >
                Clear
              </button>
            </div>
          </form>

          {error && (
            <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
          )}
        </div>

        {/* RIGHT: RESULTS (ONLY THIS SCROLLS) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8 h-[598px] flex flex-col">
          <h2 className="text-2xl font-semibold text-purple-700 mb-4">
            🍿 Recommended Movies
          </h2>

          <div className="flex-1 overflow-y-auto pr-2">
            {!movies.length && !loading && (
              <p className="text-gray-400 text-sm">
                Your personalized movie recommendations will appear here.
              </p>
            )}

            {loading && (
              <p className="text-gray-400 animate-pulse">
                Finding movies you’ll love…
              </p>
            )}

            {movies.length > 0 && (
              <div className="space-y-4">
                {movies.map((movie, index) => (
                  <div
                    key={index}
                    className="border rounded-2xl p-4 hover:shadow-md transition"
                  >
                    <h4 className="font-semibold text-gray-900">
                      {movie.title}
                    </h4>

                    <p className="text-sm text-gray-600 mt-1">
                      {movie.genre} • {movie.country}
                    </p>

                    {movie.actors && (
                      <p className="text-xs text-gray-500 mt-2">
                        Cast: {movie.actors}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieForm;
