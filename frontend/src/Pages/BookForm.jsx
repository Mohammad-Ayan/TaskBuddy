import React, { useState } from "react";

const BookForm = () => {
  const [formData, setFormData] = useState({
    bookType: "",
    location: "",
    otherInfo: "",
  });
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setBooks([]);

    try {
      const response = await fetch("http://localhost:5000/search-books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to fetch books");

      const data = await response.json();
      if (Array.isArray(data.books)) {
        setBooks(data.books);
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
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-12">
        📚 AI Book Finder
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* LEFT: INPUT (NO SCROLL) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">
            What are you looking for?
          </h3>

          <form onSubmit={handleSearch} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Book Type
              </label>
              <input
                id="bookType"
                value={formData.bookType}
                onChange={handleChange}
                placeholder="e.g. Fiction, Comics, Self-Help"
                required
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Location (optional)
              </label>
              <input
                id="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. India, USA, Online"
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Additional Preferences <span className="text-gray-400">(optional)</span>
              </label>
              <input
                id="otherInfo"
                value={formData.otherInfo}
                onChange={handleChange}
                placeholder="Themes, age group, mood, etc."
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700
                text-white font-semibold py-3 rounded-xl shadow
                transition active:scale-95"
            >
              {loading ? "Searching…" : "Find Books"}
            </button>
          </form>

          {error && (
            <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
          )}
        </div>

        {/* RIGHT: RESULTS (ONLY THIS SCROLLS) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8 h-[520px] flex flex-col">
          <h3 className="text-2xl font-semibold text-indigo-700 mb-4">
            📖 Recommended Books
          </h3>

          <div className="flex-1 overflow-y-auto pr-2">
            {!books.length && !loading && (
              <p className="text-gray-400 text-sm">
                Your personalized book recommendations will appear here.
              </p>
            )}

            {loading && (
              <p className="text-gray-400 animate-pulse">
                Finding great reads for you…
              </p>
            )}

            {books.length > 0 && (
              <div className="space-y-4">
                {books.map((book, index) => (
                  <div
                    key={index}
                    className="border rounded-2xl p-4 hover:shadow-md transition"
                  >
                    <h4 className="font-semibold text-gray-900">
                      {book.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">
                      by <span className="font-medium">{book.author}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                      <span className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full">
                        {book.genre}
                      </span>
                      {book.location && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                          {book.location}
                        </span>
                      )}
                    </div>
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

export default BookForm;
