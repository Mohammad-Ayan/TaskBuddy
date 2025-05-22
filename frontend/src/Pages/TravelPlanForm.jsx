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

  const formatLine = (line, index) => {
    const formattedLine = line.replace(/\*\*(.*?)\*\*/g, (_, match) => `<strong>${match}</strong>`);

    if (line.startsWith("*")) {
      return (
        <li
          key={index}
          className="text-base text-slate-700 flex items-start gap-2 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: `<span class="text-emerald-500">•</span> ${formattedLine.slice(1).trim()}` }}
        />
      );
    } else {
      return (
        <p
          key={index}
          className="text-base text-slate-600"
          dangerouslySetInnerHTML={{ __html: formattedLine }}
        />
      );
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 p-10 bg-gradient-to-br from-[#fdfcfb] to-[#e2d1c3] shadow-2xl rounded-3xl">
      <h2 className="text-4xl font-extrabold text-center text-emerald-700 mb-8 ">
        ✈️ Travel Plan Generator
      </h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        {["destination", "budget", "people", "days", "interests"].map((field) => (
          <div key={field}>
            <label
              htmlFor={field}
              className="block text-lg font-medium text-slate-800 capitalize"
            >
              {field}
            </label>
            <input
              type="text"
              id={field}
              placeholder={`Enter ${field}`}
              className="w-full px-4 py-2 mt-1 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white text-base transition-shadow duration-200 placeholder-gray-500 text-gray-800"
              value={formData[field]}
              onChange={handleChange}
              required
            />
          </div>
        ))}
        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 rounded-xl text-lg shadow-md transition-all duration-200"
        >
          {loading ? "Generating..." : "Generate Plan"}
        </button>
      </form>

      {error && <p className="text-red-500 mt-6 text-center">{error}</p>}

      {plan && (
        <div className="mt-10 bg-white p-6 rounded-xl shadow-inner border border-slate-200">
          <h3 className="text-2xl font-semibold text-emerald-700 mb-4 text-center">
            📍 Your Travel Plan
          </h3>
          <ul className="list-none space-y-3">
            {plan.split("\n").map((line, index) =>
              line.trim() ? formatLine(line, index) : null
            )}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TravelPlanForm;
