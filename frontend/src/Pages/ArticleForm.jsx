import React, { useState } from "react";

const ArticleForm = () => {
  const [formData, setFormData] = useState({
    topic: "",
    tone: "",
    length: "",
  });
  
  const [article, setArticle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setArticle("");

    try {
      const response = await fetch("http://localhost:5000/generate-article", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to generate article");

      const data = await response.json();
      setArticle(data.article);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 px-6 py-8 bg-white shadow-xl rounded-2xl">
      <h2 className="text-3xl font-bold text-center text-emerald-700 mb-6">✍️ Article Writer</h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          id="topic"
          type="text"
          placeholder="Enter a topic..."
          className="w-full p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none text-gray-900 placeholder-gray-500"
          value={formData.topic}
          onChange={handleChange}
          required
        />

        <input
          id="length"
          type="number"
          placeholder="Word limit (e.g. 300)"
          className="w-full p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none text-gray-900 placeholder-gray-500"
          value={formData.wordLimit}
          onChange={handleChange}
          required
        />

        <textarea
          id="tone"
          placeholder="Any other information (optional)"
          rows={4}
          className="w-full p-3 rounded-md border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none text-gray-900 placeholder-gray-500"
          value={formData.otherInfo}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-emerald-600 text-white font-semibold py-3 rounded-md hover:bg-emerald-700 transition duration-200"
        >
          {loading ? "Generating..." : "Generate Article"}
        </button>
      </form>

      {error && (
        <p className="mt-4 text-center text-red-600 font-medium">{error}</p>
      )}

      {article && (
        <div className="mt-8 bg-gray-100 text-gray-800 p-5 rounded-md whitespace-pre-line leading-relaxed">
          {article}
        </div>
      )}
    </div>
  );
};

export default ArticleForm;
