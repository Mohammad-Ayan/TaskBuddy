import React, { useEffect, useState } from "react";

const chatMessages = [
  { from: "bot", text: "Hello! I’m your AI assistant. How can I help you today?" },
  { from: "user", text: "I need to plan a trip to Japan for 10 days." },
  { from: "bot", text: "Here’s a 10-day Japan itinerary:" },
  { from: "bot", text: "• Days 1-3: Tokyo (Shibuya, Shinjuku, Akihabara)" },
  { from: "bot", text: "• Days 4-5: Kyoto (temples, bamboo forest)" },
  { from: "bot", text: "• Day 6: Nara (deer park, historic sites)" },
  { from: "bot", text: "• Days 7-8: Osaka (castle, food districts)" },
  { from: "bot", text: "• Days 9-10: Hakone (Mt. Fuji views, hot springs)" },
  { from: "bot", text: "Would you like me to provide more details for any specific location?" }
];

const HeroSection = () => {
  const [messages, setMessages] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < chatMessages.length) {
      const timer = setTimeout(() => {
        setMessages((prev) => [...prev, chatMessages[index]]);
        setIndex(index + 1);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [index]);

  return (
    <section className="relative py-20 px-6 md:px-20 overflow-hidden">

      {/* Background video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/assets/hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-sm z-10"></div>

      {/* Foreground content */}
      <div className="relative z-20 flex flex-col md:flex-row items-center justify-between gap-10">

        {/* Left Content */}
        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
            Unleash the Power of <span className="text-indigo-600">AI</span> in Your Daily Life
          </h1>
          <p className="text-lg md:text-xl mb-6 text-gray-700">
            One Platform, Endless Possibilities. <span className="font-semibold">AIToolkit</span> brings you powerful AI tools for writing, planning, recommending, and more.
          </p>
          <div className="flex justify-center md:justify-start gap-4 mt-6">
            <button className="
    px-6 py-3 rounded-xl
    bg-indigo-600 text-white font-medium
    shadow-lg hover:shadow-xl
    hover:bg-indigo-700
    transition active:scale-95
  ">
    Try for Free
  </button>
            <button className="
    px-6 py-3 rounded-xl
    bg-gray-100 text-gray-900 font-medium
    border border-gray-200
    hover:bg-gray-50
    transition
  ">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Chat Box */}
        <div className="bg-white shadow-xl rounded-2xl mt-6 w-full md:w-[440px] h-[460px] p-4 flex flex-col border border-gray-200">
          <div className="text-indigo-600 font-semibold mb-3.5">AI Assistant</div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-start gap-2 ${msg.from === "bot" ? "justify-start" : "justify-end"
                  }`}
              >
                {msg.from === "bot" && (
                  <img
                    src="/assets/bot.png"
                    alt="Bot"
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <div
                  className={`p-3 text-sm rounded-xl max-w-[80%] ${msg.from === "bot"
                      ? "bg-gray-100 text-gray-800"
                      : "bg-blue-100 text-gray-900"
                    }`}
                >
                  {msg.text}
                </div>
                {msg.from === "user" && (
                  <img
                    src="/assets/user.png"
                    alt="User"
                    className="w-8 h-8 rounded-full"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Disabled input */}
          <input
            type="text"
            disabled
            placeholder="Type your message..."
            className="mt-4 px-4 py-2 text-sm border border-gray-300 rounded-lg w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
