import React from "react";

const ChatbotPreview = () => {
  return (
    <section className="relative bg-white overflow-hidden py-5 px-6 md:px-20">
      {/* Marquee Animation Bar */}
      <div className="absolute top-0 left-0 w-full bg-gradient-to-r from-indigo-50 via-blue-50 to-purple-50 py-2 overflow-hidden z-10 shadow-inner">
        <div className="animate-marquee whitespace-nowrap text-indigo-700 font-semibold text-sm md:text-base px-4 tracking-wide">
          🚀 All-in-One AI Tools → ✉️ Email Writer • 📄 Article Generator • 🎬 Movie Recommender • ✈️ Travel Planner • 💻 Coding Assistant • 🌐 Language Translator • All with One Click!
        </div>
      </div>

     
      {/* Inline Animation Style */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ChatbotPreview;
