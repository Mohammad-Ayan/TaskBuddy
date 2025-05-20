import React from "react";
import { useNavigate, Link } from "react-router-dom";


const HomePage = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-blue-100 py-20 px-6 md:px-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-gray-900">
          Unleash the Power of AI in Your Daily Life
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-6">
          One Platform, Endless Possibilities. <span className="font-semibold">AI Toolkit</span> brings you powerful AI tools for writing, planning, recommending, and more.
        </p>
        <div className="flex justify-center gap-4 mt-6">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700 transition">
            Try for Free
          </button>
          <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-xl hover:bg-blue-50 transition">
            Watch Demo
          </button>
        </div>
      </section>

      {/* Chatbot Preview Section */}
      <section className="grid md:grid-c  ols-2 items-center gap-10 px-6 md:px-20 py-16 bg-white">
        <div>
          <h2 className="text-3xl font-bold mb-4 text-gray-900">Powerful AI Tools in One Platform</h2>
          <p className="mb-4 text-gray-700">
            From content writing to smart recommendations, our AI does it all. One dashboard, unlimited productivity.
          </p>
        </div>
        <div className="bg-gray-100 rounded-xl p-4 shadow">
          <img src="/images/chatbot-preview.png" alt="AI Chatbot" className="rounded-xl" />
        </div>
      </section>

      {/* Feature Boxes */}
      <section className="bg-gray-50 py-20 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">Your AI Toolkit</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "Email Writer", path: "/email" },
            { name: "Travel Planner", path: "/travel" },
            { name: "Movie Finder", path: "/movies" },
            { name: "Book Finder", path: "/books" },
            { name: "AI Chatbot", path: "/chatbot" },
            { name: "Article Writer", path: "/article" },
            { name: "Translator", path: "/translate" },
          ].map(({ name, path }) => (
            <Link to={path} key={name}>
              <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition hover:scale-105">
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{name}</h3>
                <p className="text-gray-600 text-sm">
                  An intelligent assistant to help with your {name.toLowerCase()} needs instantly.
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Demo Video */}
      <section className="bg-white py-20 px-6 md:px-20 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-900">See Toolkit in Action</h2>
        <p className="mb-8 text-gray-700">Watch how AI tools can transform your workflow and save you hours of time.</p>
        <div className="aspect-video w-full max-w-3xl mx-auto rounded-xl overflow-hidden shadow">
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Demo Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-20 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            { title: "Create Your Account", desc: "Sign up with your email and start exploring tools right away." },
            { title: "Choose a Tool", desc: "Select from a wide variety of AI features designed to boost productivity." },
            { title: "Get Instant Results", desc: "Submit your input and get smart responses instantly." },
          ].map(({ title, desc }) => (
            <div key={title} className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{title}</h3>
              <p className="text-gray-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow hover:bg-blue-700 transition">
            Get Started Now
          </button>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20 px-6 md:px-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">What Our Users Say</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { name: "John Doe", title: "Content Creator", comment: "The AI writer saved me hours each week!", image: "/images/user1.jpg" },
            { name: "Sarah Smith", title: "Freelancer", comment: "Travel planner is a game-changer for my trips.", image: "/images/user2.jpg" },
            { name: "Alex Kim", title: "Marketer", comment: "AI recommendations are spot on.", image: "/images/user3.jpg" },
          ].map(({ name, title, comment, image }) => (
            <div key={name} className="bg-gray-50 p-6 rounded-xl shadow">
              <div className="flex items-center gap-4 mb-4">
                <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-semibold text-gray-800">{name}</h4>
                  <p className="text-sm text-gray-600">{title}</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm">"{comment}"</p>
              <div className="mt-2 text-yellow-400">★★★★★</div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <button className="bg-blue-600 text-white px-8 py-3 rounded-xl shadow hover:bg-blue-700 transition">
            Start Your Free Trial Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-6 md:px-20">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold text-white mb-2">AI Toolkit</h4>
            <p className="text-sm">Smart tools to power your productivity, creativity, and more.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Tools</h4>
            <ul className="space-y-1 text-sm">
              <li>Email Writer</li>
              <li>Travel Planner</li>
              <li>Movie Finder</li>
              <li>AI Chatbot</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Company</h4>
            <ul className="space-y-1 text-sm">
              <li>About Us</li>
              <li>Careers</li>
              <li>Blog</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-2">Legal</h4>
            <ul className="space-y-1 text-sm">
              <li>Privacy Policy</li>
              <li>Terms & Conditions</li>
              <li>Contact Us</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-sm mt-10 text-gray-500">© {new Date().getFullYear()} AI Toolkit. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;
