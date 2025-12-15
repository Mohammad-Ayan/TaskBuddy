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
    <div className="max-w-7xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        🌍 AI Translator
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* LEFT: INPUT (NO SCROLL) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Translation Settings
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Text to Translate
              </label>
              <textarea
              
                id="text"
                rows="5"
                value={formData.text}
                onChange={handleChange}
                placeholder="Enter text here…"
                required
                className="mt-1 w-full text-gray-700 px-4 py-3 rounded-xl border border-gray-300 resize-none
                  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  From Language
                </label>
                <input
                  id="fromLang"
                  value={formData.fromLang}
                  onChange={handleChange}
                  placeholder="e.g. English"
                  required
                  className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                    focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  To Language
                </label>
                <input
                  id="toLang"
                  value={formData.toLang}
                  onChange={handleChange}
                  placeholder="e.g. Spanish"
                  required
                  className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                    focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="
                w-full bg-indigo-600 hover:bg-indigo-700
                text-white font-semibold
                text-sm sm:text-base
                px-6 py-3
                rounded-xl shadow
                transition active:scale-95
                disabled:opacity-60
                whitespace-nowrap
              "
            >
              {loading ? "Translating…" : "Translate"}
            </button>
          </form>

          {error && (
            <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
          )}
        </div>

        {/* RIGHT: OUTPUT (ONLY THIS SCROLLS) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8 h-[458px] flex flex-col">
          <h2 className="text-2xl font-semibold text-emerald-700 mb-4">
            ✅ Translation Result
          </h2>

          <div className="flex-1 overflow-y-auto pr-2">
            {!translated && !loading && (
              <p className="text-gray-400 text-sm">
                Your translated text will appear here.
              </p>
            )}

            {loading && (
              <p className="text-gray-400 animate-pulse">
                Translating your text…
              </p>
            )}

            {translated && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-emerald-900 whitespace-pre-wrap leading-relaxed">
                {translated}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TranslateForm;
