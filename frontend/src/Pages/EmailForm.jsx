import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const EmailForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subject: "",
    recipient: "",
    date: "",
    otherInfo: "",
  });
  const [generatedEmail, setGeneratedEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setGeneratedEmail("");

    try {
      const response = await fetch("http://localhost:5000/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: formData.subject.trim(),
          recipient: formData.recipient.trim(),
          date: formData.date,
          otherInfo: formData.otherInfo.trim(),
        }),
      });

      if (!response.ok) throw new Error("Failed to generate email");

      const data = await response.json();
      setGeneratedEmail(data.email);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-xl bg-white p-8 rounded-2xl shadow-xl">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-indigo-600 flex items-center justify-center gap-2">
            <span>📨</span> Email Drafting Assistant
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Generate, preview, and copy professional emails in seconds. Fill in the details below and let AI do the rest!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Recipient Email */}
          <div>
            <label htmlFor="recipient" className="block text-sm font-medium text-gray-700 mb-1">
              Recipient Email
            </label>
            <input
              type="email"
              id="recipient"
              placeholder="e.g. john.doe@email.com"
              value={formData.recipient}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 text-gray-800"
            />
          </div>

          {/* Subject */}
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              placeholder="Subject of your email"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 text-gray-800"
            />
          </div>

          {/* Date */}
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              id="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 text-gray-800"
            />
          </div>

          {/* Additional Info */}
          <div>
            <label htmlFor="otherInfo" className="block text-sm font-medium text-gray-700 mb-1">
              Additional Details <span className="text-gray-400 text-xs">(optional)</span>
            </label>
            <textarea
              id="otherInfo"
              rows="4"
              placeholder="Add any extra information, context, or points you'd like to include (optional)."
              value={formData.otherInfo}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500 text-gray-800"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-md transition duration-300"
            >
              {loading ? "Generating..." : "🚀 Generate Email"}
            </button>
            <button
              type="button"
              onClick={() =>
                setFormData({ subject: "", recipient: "", date: "", otherInfo: "" })
              }
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 rounded-md transition duration-300"
            >
              ❌ Clear
            </button>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <p className="mt-4 text-center text-red-500 font-medium">{error}</p>
        )}

        {/* Generated Email Output */}
        {generatedEmail && (
          <div className="mt-6 p-4 bg-gray-100 rounded-lg border border-gray-300">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              ✉️ Generated Email:
            </h3>
            <pre className="whitespace-pre-wrap text-sm text-gray-700">{generatedEmail}</pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmailForm;
