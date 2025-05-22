import React from "react";
import { CheckCircle } from "lucide-react"; 
import icon1 from "/assets/account.png";
import icon2 from "/assets/task.png";
import icon3 from "/assets/success.png";

const steps = [
  {
    title: "Create Your Account",
    desc: "Sign up for free and get instant access to all our AI tools. No credit card required to start.",
    icon: icon1,
  },
  {
    title: "Choose Your Tool",
    desc: "Select from our range of AI tools based on your specific need – writing, planning, or getting recommendations.",
    icon: icon2,
  },
  {
    title: "Get Results Instantly",
    desc: "Receive high-quality AI-generated content in seconds. Edit, save, or export your results with ease.",
    icon: icon3,
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-purple-50 py-20 px-6 md:px-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-poppins">
          How It Works
        </h2>
        <p className="text-gray-600 mt-2 text-sm md:text-base">
          Getting started with AIToolkit is easy. Just follow these simple steps.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {steps.map(({ title, desc, icon }, index) => (
          <div
            key={title}
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-lg transition border border-gray-100 relative"
          >
            <div className="absolute -top-4 -left-4 bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow text-sm font-semibold">
              {index + 1}
            </div>
            <div className="flex flex-col items-center gap-4 mb-6">
              <img src={icon} alt={title} className="w-26 h-32 rounded-xl object-contain" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2 text-left">{title}</h3>
            <p className="text-gray-800 text-s leading-relaxed text-left">{desc}</p>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-medium shadow hover:bg-indigo-700 transition duration-300">
          Get Started Now
        </button>
      </div>
    </section>
  );
};

export default HowItWorks;
