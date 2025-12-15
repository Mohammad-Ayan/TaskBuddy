import React, { useState } from "react";

const EmailForm = () => {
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
      <div className="w-full max-w-none px-14 py-12">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-12">
        📨 AI Email Generator
      </h2>

      <div className="grid grid-cols-1  lg:grid-cols-2 gap-10 items-start">
        {/* LEFT: INPUT (NO SCROLL) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Email Details
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Recipient
              </label>
              <input
                id="recipient"
                type="email"
                value={formData.recipient}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Subject
              </label>
              <input
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject of your email"
                required
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Date
              </label>
              <input
                id="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300
                  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Additional Context <span className="text-gray-400">(optional)</span>
              </label>
              <textarea
                id="otherInfo"
                rows="4"
                value={formData.otherInfo}
                onChange={handleChange}
                placeholder="Any extra details you want included…"
                className="mt-1 w-full px-4 py-2.5 rounded-xl border border-gray-300 resize-none
                  focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700
                  text-white font-semibold py-3 rounded-xl shadow
                  transition active:scale-95"
              >
                {loading ? "Generating…" : "Generate Email"}
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    subject: "",
                    recipient: "",
                    date: "",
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

        {/* RIGHT: OUTPUT (ONLY THIS SCROLLS) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8 h-[520px] flex flex-col">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-4">
            ✉️ Email Preview
          </h2>

          <div className="flex-1 overflow-y-auto pr-2">
            {!generatedEmail && !loading && (
              <p className="text-gray-400 text-sm">
                Your generated email will appear here.
              </p>
            )}

            {loading && (
              <p className="text-gray-400 animate-pulse">
                Writing your email…
              </p>
            )}

            {generatedEmail && (
              <div className="space-y-4 text-gray-800 leading-relaxed">
                {generatedEmail.split("\n").map((line, idx) =>
                  line.trim() ? (
                    <p key={idx}>{line}</p>
                  ) : (
                    <br key={idx} />
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailForm;
