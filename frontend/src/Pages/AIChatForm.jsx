import React, { useState } from "react";

const AIChatForm = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    const newMessages = [...messages, userMessage];

    setMessages(newMessages);
    setLoading(true);
    setError("");
    setInput("");

    try {
      const res = await fetch("http://localhost:5000/ask-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();

      if (data.answer) {
        const aiMessage = { role: "ai", content: data.answer };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        throw new Error("Invalid AI response");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-16 bg-white rounded-2xl shadow-xl border border-gray-200">
      <div className="text-center px-6 py-8 bg-gradient-to-b from-purple-50 to-white rounded-t-2xl">
        <p className="text-sm text-purple-500 font-medium">AI Chat Support</p>
        <h1 className="text-2xl md:text-3xl font-bold text-purple-700 mt-1">
          Hi! I’m your TaskBuddy Assistant
        </h1>
        <p className="text-gray-500 mt-2 text-sm md:text-base">
          Ask me anything about tasks, emails, planning, recommendations, or let me guide you to the right tool!
        </p>
      </div>

      <div className="px-6 py-4 h-80 overflow-y-auto bg-gray-50 border-t border-b border-gray-200">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-3 px-4 py-3 rounded-xl text-sm max-w-xs ${
              msg.role === "user"
                ? "ml-auto bg-purple-100 text-right text-purple-800"
                : "mr-auto bg-blue-50 text-left text-blue-800"
            }`}
          >
            <span className="block font-semibold mb-1">{msg.role === "user" ? "You" : "Buddy"}</span>
            {msg.content}
          </div>
        ))}
        {loading && (
          <p className="text-center text-sm text-gray-400">Buddy is typing...</p>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 px-6 py-4 bg-white rounded-b-2xl">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          className="flex-grow px-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium transition"
        >
          Send
        </button>
      </form>

      {error && (
        <p className="text-center text-red-500 text-sm mt-2">{error}</p>
      )}
    </div>
  );
};

export default AIChatForm;
