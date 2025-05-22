import React, { useState } from "react";

const TranslateForm = () => {
  const [formData, setFormData] = useState({
    text: "",
    fromLang: "",
    toLang: "",
  });
  const [translated, setTranslated] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTranslated("");

    try {
      const response = await fetch("http://localhost:5000/translate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errRes = await response.json();
        throw new Error(errRes.error || "Translation failed");
      }

      const data = await response.json();
      setTranslated(data.translated); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-12 p-8 bg-white rounded-2xl shadow-lg border border-gray-200">
      <h2 className="text-3xl font-bold text-center text-indigo-600">AI Translator</h2>
      <form className="space-y-6 mt-6" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="text" className="block text-sm font-medium text-gray-700 mb-1">
            Text to Translate
          </label>
          <textarea
            id="text"
            rows="4"
            placeholder="Enter your text here..."
            className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 text-gray-800"
            value={formData.text}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="fromLang" className="block text-sm font-medium text-gray-700 mb-1">
              From Language
            </label>
            <input
              id="fromLang"
              placeholder="e.g. English"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 text-gray-800"
              value={formData.fromLang}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label htmlFor="toLang" className="block text-sm font-medium text-gray-700 mb-1">
              To Language
            </label>
            <input
              id="toLang"
              placeholder="e.g. Spanish"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 text-gray-800"
              value={formData.toLang}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 py-3 px-4 rounded-lg font-semibold transition-all duration-200 placeholder-gray-500 text-gray-800"
        >
          {loading ? "Translating..." : "Translate"}
        </button>
      </form>

      {error && <p className="text-red-500 mt-4 text-center">{error}</p>}

      {translated && (
  <div className="mt-6 bg-emerald-50 border border-emerald-300 rounded-lg p-4">
    <p className="text-emerald-800 text-lg font-medium whitespace-pre-wrap">{translated}</p>
  </div>
)}
    </div>
  );
};

export default TranslateForm;
