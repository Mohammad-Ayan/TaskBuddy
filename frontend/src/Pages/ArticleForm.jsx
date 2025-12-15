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

  // 🧠 Clean article into readable blocks
  const renderArticle = () => {
    return article.split("\n").map((line, idx) => {
      const text = line.trim();
      if (!text) return <br key={idx} />;

      // Headings
      if (text.length < 80 && text === text.toUpperCase()) {
        return (
          <h3 key={idx} className="text-xl font-semibold mt-6 mb-2 text-gray-900">
            {text}
          </h3>
        );
      }

      return (
        <p key={idx} className="text-gray-700 leading-relaxed mb-4">
          {text}
        </p>
      );
    });
  };

  return (
    <div className="w-full max-w-none px-6 lg:px-16 py-12">

      <h1 className="text-4xl font-bold text-center text-emerald-700 mb-12">
        ✍️ AI Article Writer
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* LEFT: INPUT (NO SCROLL) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Article Settings
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Topic
              </label>
              <input
                id="topic"
                value={formData.topic}
                onChange={handleChange}
                placeholder="e.g. The Future of Artificial Intelligence"
                required
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Tone
              </label>
              <input
                id="tone"
                value={formData.tone}
                onChange={handleChange}
                placeholder="Formal, Casual, Informative, Persuasive"
                required
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Length (words)
              </label>
              <input
                id="length"
                type="number"
                value={formData.length}
                onChange={handleChange}
                placeholder="e.g. 600"
                required
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                w-full bg-emerald-600 hover:bg-emerald-700
                text-white font-semibold
                text-sm sm:text-base
                px-6 py-3
                rounded-xl shadow
                transition active:scale-95
                disabled:opacity-60
                whitespace-nowrap
              "
            >
              {loading ? "Writing…" : "Generate Article"}
            </button>
          </form>

          {error && (
            <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
          )}
        </div>

        {/* RIGHT: ARTICLE CANVAS (ONLY THIS SCROLLS) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8 h-[442px] flex flex-col">
          <h2 className="text-2xl font-semibold text-emerald-700 mb-4">
            📄 Article Preview
          </h2>

          <div className="flex-1 overflow-y-auto pr-2">
            {!article && !loading && (
              <p className="text-gray-400 text-sm">
                Your generated article will appear here.
              </p>
            )}

            {loading && (
              <p className="text-gray-400 animate-pulse">
                Writing a high-quality article for you…
              </p>
            )}

            {article && (
              <div className="prose max-w-none">
                {renderArticle()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleForm;
