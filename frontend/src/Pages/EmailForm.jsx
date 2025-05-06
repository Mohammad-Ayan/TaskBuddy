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

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // Handle Form Submission & API Call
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

      console.log("Response:", response);

      if (!response.ok) throw new Error("Failed to generate email");

      const data = await response.json();
      setGeneratedEmail(data.email);

      // ✅ Optionally navigate after submission
      // navigate("/somewhere"); // Change "/somewhere" to the target page
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold text-center text-gray-800 mb-4">Email Generator</h2>
      
      <form className="space-y-4" onSubmit={handleSubmit}>
        {/* Subject */}
        <div>
          <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
          <input type="text" id="subject" placeholder="Enter email subject"
            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.subject} onChange={handleChange} required />
        </div>

        {/* Recipient */}
        <div>
          <label htmlFor="recipient" className="block text-sm font-medium text-gray-700">Recipient</label>
          <input type="email" id="recipient" placeholder="Enter recipient email"
            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.recipient} onChange={handleChange} required />
        </div>

        {/* Date */}
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
          <input type="date" id="date"
            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            value={formData.date} onChange={handleChange} required />
        </div>

        {/* Other Info */}
        <div>
          <label htmlFor="otherInfo" className="block text-sm font-medium text-gray-700">Other Info</label>
          <textarea id="otherInfo" placeholder="Enter additional details..."
            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none h-24 resize-none"
            value={formData.otherInfo} onChange={handleChange}></textarea>
        </div>

        {/* Submit Button */}
        <button type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition duration-300"
          disabled={loading}>
          {loading ? "Generating..." : "Generate Email"}
        </button>
      </form>

      {/* Error Message */}
      {error && <p className="text-red-500 mt-4 text-center">{error}</p>}

      {/* Generated Email Output */}
      {generatedEmail && (
        <div className="mt-6 p-4 text-gray-700 rounded-md shadow">
          <h3 className="text-lg font-semibold">Generated Email:</h3>
          <p className="mt-2 text-gray-700">{generatedEmail}</p>
        </div>
      )}
    </div>
  );
};

export default EmailForm;
