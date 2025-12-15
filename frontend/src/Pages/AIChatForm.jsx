import React, { useEffect, useRef, useState } from "react";

const AIChatForm = () => {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      content: "Hi! 👋 I’m your TaskBuddy AI. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    const newMessages = [...messages, userMessage];

    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const res = await fetch("http://localhost:5000/ask-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();

      if (data.answer) {
        setMessages((prev) => [
          ...prev,
          { role: "ai", content: data.answer },
        ]);
      } else {
        throw new Error("Invalid AI response");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full flex justify-center px-4 py-16">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-indigo-50 to-purple-50 border-b">
          <h1 className="text-xl md:text-2xl font-semibold text-gray-900">
            🤖 TaskBuddy AI
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Ask anything — planning, writing, travel, ideas, or productivity.
          </p>
        </div>

        {/* Messages */}
        <div className="h-[340px] overflow-y-auto px-6 py-6 bg-gray-50 space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"
                }`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm
               break-words whitespace-pre-wrap
               ${msg.role === "user"
                    ? "bg-indigo-600 text-white rounded-br-md"
                    : "bg-white text-gray-800 rounded-bl-md border"
                  }
                `}
              >

                {msg.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border rounded-2xl px-4 py-2 text-sm text-gray-500 shadow-sm">
                TaskBuddy is typing…
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-4 py-4 border-t bg-white"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message here…"
            className="
              flex-1 px-4 py-3 rounded-full text-sm
              border border-gray-300
              focus:outline-none focus:ring-2 focus:ring-indigo-500
            "
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="
            px-6 py-3 rounded-full
           bg-indigo-600 text-white text-sm font-medium
           hover:bg-indigo-700
             disabled:opacity-40
             transition active:scale-95
            "
          >
            Send
          </button>

        </form>

        {error && (
          <p className="text-center text-sm text-red-500 py-2">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default AIChatForm;
