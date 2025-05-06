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

      // ✅ Correct: Directly setting the books array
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
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
        Can't Decide? Let Buddy Be Your Book Genie!
      </h2>

      <form className="space-y-6" onSubmit={handleSearch}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="bookType" className="block text-sm font-medium text-gray-700">
              Book Type
            </label>
            <input
              type="text"
              id="bookType"
              placeholder="Enter book type (e.g., Novel, Comics)"
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={formData.bookType}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">
              Location
            </label>
            <input
              type="text"
              id="location"
              placeholder="Enter book location"
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={formData.location}
              onChange={handleChange}
            />
          </div>

          <div>
            <label htmlFor="otherInfo" className="block text-sm font-medium text-gray-700">
              Other Info
            </label>
            <input
              type="text"
              id="otherInfo"
              placeholder="Enter other information about the book"
              className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
              value={formData.otherInfo}
              onChange={handleChange}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-md transition duration-300 text-lg"
          disabled={loading}
        >
          {loading ? "Searching..." : "Search Books"}
        </button>
      </form>

      {error && <p className="text-red-500 text-center mt-4">{error}</p>}

      {books.length > 0 && (
        <div className="mt-6 p-4 bg-gray-100 rounded-lg">
          <h3 className="text-lg font-semibold">Search Results:</h3>
          <ul className="mt-2 space-y-2">
            {books.map((book, index) => (
              <li key={index} className="border p-2 rounded bg-white shadow">
                <strong>{book.title}</strong> by {book.author} ({book.genre}) - {book.location}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default BookForm;
