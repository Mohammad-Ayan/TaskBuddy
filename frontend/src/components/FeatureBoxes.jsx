import React from "react";
import { Link } from "react-router-dom";

const tools = [
  {
    name: "Email Writer",
    description: "Craft professional, persuasive emails in seconds. Perfect for business communication, follow-ups, and more.",
    path: "/email",
    icon: "/assets/email.png",
    cta: "Try Email Writer",
    color: "bg-indigo-100",
    linkColor: "text-indigo-700",
  },
  {
    name: "Travel Planner",
    description: "Get personalized travel itineraries complete with sights, restaurants, and recommendations based on your preferences.",
    path: "/travel",
    icon: "/assets/plane.png",
    cta: "Plan Your Trip",
    color: "bg-teal-100",
    linkColor: "text-teal-700",
  },
  {
    name: "Movie",
    description: "Discover your next favorite movie with personalized recommendations based on your tastes.",
    path: "/movies",
    icon: "/assets/movie.png",
    cta: "Get Recommendations",
    color: "bg-pink-100",
    linkColor: "text-pink-700",
  },
  {
    name: "Book",
    description: "Find books tailored to your interests with AI-powered recommendations across genres and authors.",
    path: "/books",
    icon: "/assets/book.png",
    cta: "Find Books",
    color: "bg-indigo-100",
    linkColor: "text-indigo-700",
  },
  {
    name: "AI Chatbot",
    description: "Chat with our advanced AI assistant about anything. Get answers, ideas, and solutions instantly.",
    path: "/ask-ai",
    icon: "/assets/message.png",
    cta: "Start Chatting",
    color: "bg-blue-100",
    linkColor: "text-blue-700",
  },
  {
    name: "Article & Content Writer",
    description: "Generate high-quality, engaging content for blogs, social media, or websites on any topic in seconds.",
    path: "/article",
    icon: "/assets/article.png",
    cta: "Create Content",
    color: "bg-purple-100",
    linkColor: "text-purple-700",
  },
  {
    name: "Programming Assistant",
    description: "Get help with coding problems, generate code snippets, and debug your programs with AI assistance.",
    path: "/code",
    icon: "/assets/code.png",
    cta: "Code Smarter",
    color: "bg-yellow-100",
    linkColor: "text-yellow-700",
  },
  {
    name: "Translator",
    description: "Instantly translate text across languages with high accuracy. Great for global communication.",
    path: "/translate",
    icon: "/assets/translate.png",
    cta: "Translate Now",
    color: "bg-green-100",
    linkColor: "text-green-700",
  },
  {
    name: "Coming Soon",
    description: "More powerful AI tools will be added soon. Stay tuned for the next innovation in your AI toolkit.",
    path: "#",
    icon: "/assets/soon.png",
    cta: "Coming Soon",
    color: "bg-gray-100",
    linkColor: "text-gray-700",
  },
];

const FeatureBoxes = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-16 px-4 sm:px-6 lg:px-20">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-900">
        Powerful AI Tools in One Platform
      </h2>
      <p className="text-center max-w-2xl mx-auto text-gray-700 mb-12 text-base sm:text-lg">
        Discover a suite of AI-powered tools designed to make your life easier and more productive.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map(({ name, description, path, icon, cta, color, linkColor }) => (
          <div
            key={name}
            className={`${color} p-5 rounded-2xl shadow-md border border-transparent hover:shadow-lg transition-transform hover:scale-[1.02] text-left`}
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0">
                <img
                  src={icon}
                  alt={`${name} icon`}
                  className="w-14 h-14 object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
                <p className="text-sm text-gray-700 mt-1">{description}</p>
              </div>
            </div>
            <Link
              to={path}
              className={`${linkColor} hover:underline text-sm font-medium inline-flex items-center gap-1 mt-2`}
            >
              {cta} <span>→</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureBoxes;
