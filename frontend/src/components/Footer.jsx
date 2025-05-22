import React from "react";

const Footer = () => {
  return (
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
  );
};

export default Footer;
