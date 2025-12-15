import React, { useState } from "react";

const TravelPlanForm = () => {
  const [formData, setFormData] = useState({
    destination: "",
    budget: "",
    people: "",
    days: "",
    interests: "",
  });
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPlan("");

    try {
      const response = await fetch("http://localhost:5000/generate-travel-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to generate travel plan");

      const data = await response.json();
      setPlan(data.plan);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🧠 Clean & format AI text into readable blocks
  const renderPlan = () => {
    return plan.split("\n").map((line, idx) => {
      const text = line.replace(/\*\*/g, "").trim();
      if (!text) return null;

      // Headings (Days, Sections)
      if (/^days?/i.test(text)) {
        return (
          <h4 key={idx} className="mt-6 mb-2 text-lg font-semibold text-emerald-700">
            {text}
          </h4>
        );
      }

      // Bullet points
      if (text.startsWith("-") || text.startsWith("•")) {
        return (
          <li key={idx} className="ml-4 list-disc text-slate-700">
            {text.replace(/^[-•]\s*/, "")}
          </li>
        );
      }

      // Normal paragraph
      return (
        <p key={idx} className="text-slate-600 leading-relaxed">
          {text}
        </p>
      );
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-center text-emerald-700 mb-12">
        ✈️ AI Travel Planner
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* LEFT: FORM (NO SCROLL) */}
        <div className="bg-white rounded-3xl shadow-lg border p-8">
          <h3 className="text-2xl font-semibold text-slate-800 mb-6">
            Trip Details
          </h3>

          <form className="space-y-5" onSubmit={handleSubmit}>
            {["destination", "budget", "people", "days", "interests"].map(
              (field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-slate-700 capitalize">
                    {field}
                  </label>
                  <input
                    id={field}
                    value={formData[field]}
                    onChange={handleChange}
                    placeholder={`Enter ${field}`}
                    className="mt-1 w-full px-4 py-2.5 text-base text-slate-800 rounded-xl border border-slate-300
                      focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                    required
                  />
                </div>
              )
            )}

            <button
              type="submit"
              className="w-full mt-6 bg-emerald-500 hover:bg-emerald-600
                text-white font-semibold py-3 rounded-xl shadow
                transition active:scale-95"
            >
              {loading ? "Generating..." : "Generate Travel Plan"}
            </button>
          </form>

          {error && (
            <p className="text-red-500 text-sm mt-4 text-center">{error}</p>
          )}
        </div>

        {/* RIGHT: OUTPUT (ONLY THIS SCROLLS) */}
        <div className="bg-white rounded-3xl shadow-lg border p-6 h-[520px] flex flex-col">
          <h3 className="text-2xl font-semibold text-emerald-700 mb-4">
            📍 Your Itinerary
          </h3>

          <div className="flex-1 overflow-y-auto pl-2 pr-2">
            {!plan && !loading && (
              <p className="text-slate-400 text-sm">
                Your personalized travel plan will appear here.
              </p>
            )}

            {loading && (
              <p className="text-slate-400 animate-pulse">
                Crafting your perfect journey…
              </p>
            )}

            {plan && (
              <div className="space-y-3">{renderPlan()}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TravelPlanForm;
