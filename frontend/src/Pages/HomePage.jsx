import React from "react";
import Navbar from "../components/NavBar";
import HeroSection from "../components/HeroSection";
import ChatbotPreview from "../components/ChatbotPreview";
import FeatureBoxes from "../components/FeatureBoxes";
import DemoVideo from "../components/DemoVideo";
import HowItWorks from "../components/HowItWorks";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="font-sans text-gray-800 overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ChatbotPreview />
      <FeatureBoxes />
      <DemoVideo />
      <HowItWorks />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default HomePage;
